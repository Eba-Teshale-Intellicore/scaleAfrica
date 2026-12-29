from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import IntegrityError

from rest_framework import serializers, status, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import (
    MultiPartParser,
    FormParser,
    JSONParser,
)
from rest_framework.permissions import IsAdminUser, AllowAny
from rest_framework.response import Response

from ..models.category import Category
from ..serializers.admin import CategorySerializer
from ..services.category_service import CategoryService
from ..permissions import AdminAPIUUIDPermission

from rest_framework.filters import (SearchFilter, OrderingFilter, )
from django_filters.rest_framework import (DjangoFilterBackend,)
from ..filters.categories import CategoryFilter

import logging

logger = logging.getLogger(__name__)

class CategoryViewSet(viewsets.ModelViewSet):

    serializer_class = CategorySerializer
    parser_classes = [ MultiPartParser,FormParser,JSONParser,]
    # permission_classes = [ IsAdminUser,AdminAPIUUIDPermission,]
    permission_classes = [AllowAny]

    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter,
    ]

    filterset_class = CategoryFilter
    search_fields = [
        "name",
        "slug",
        "parent__name",
    ]
    ordering_fields = [
        "name",
        "slug",
        "display_order",
        "created_at",
        "updated_at",
    ]
    ordering = [
        "display_order",
        "name",
    ]

    def get_queryset(self):
        return (
            Category.objects
            .select_related("parent")
            .all()
        )

    def handle_service_error(self, error):
        if isinstance(error, DjangoValidationError):
            if hasattr(error, "message_dict"):
                detail = error.message_dict
            else:
                detail = error.messages
            raise serializers.ValidationError(detail)

        if isinstance(error, IntegrityError):
            raise serializers.ValidationError(
                "The category conflicts with existing database data."
            )
        raise error

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            category = CategoryService.create_category(serializer.validated_data)

        except (DjangoValidationError, IntegrityError) as error:
            self.handle_service_error(error)

        return Response(
            self.get_serializer(category).data,
            status=status.HTTP_201_CREATED
        )

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop("partial", False)
        category = self.get_object()
        serializer = self.get_serializer(
            category,
            data=request.data,
            partial=partial
        )
        serializer.is_valid(raise_exception=True)
        try:
            updated_category = CategoryService.update_category(
                category.pk,
                serializer.validated_data
            )
        except (DjangoValidationError, IntegrityError) as error:
            self.handle_service_error(error)
        return Response(
            self.get_serializer(updated_category).data,
            status=status.HTTP_200_OK
        )

    def destroy(self, request, *args, **kwargs):
        category = self.get_object()
        try:
            CategoryService.deactivate_category(
                category.pk
            )
        except (DjangoValidationError, IntegrityError) as error:
            self.handle_service_error(error)

        return Response(
            status=status.HTTP_204_NO_CONTENT
        )

    @action(
        detail=True,
        methods=["post"],
        url_path="activate"
    )
    def activate(self, request, pk=None):
        category = self.get_object()
        try:
            category = CategoryService.activate_category(
                category.pk
            )
        except (DjangoValidationError, IntegrityError) as error:
            self.handle_service_error(error)
        return Response(
            self.get_serializer(category).data,
            status=status.HTTP_200_OK
        )
