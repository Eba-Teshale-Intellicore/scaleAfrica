
from rest_framework import status, viewsets
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser

from ..models import Category
from ..serializers import CategorySerializer
from ..services.category_service import CategoryService


class CategoryViewSet(viewsets.ModelViewSet):

    serializer_class = CategorySerializer

    queryset = Category.objects.all()

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return []

        return [IsAdminUser()]

    def get_queryset(self):
        queryset = Category.objects.select_related("parent")

        if self.action in ["list", "retrieve"]:
            queryset = queryset.filter(is_active=True)

        return queryset

    def create(self, request, *args, **kwargs):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        category = CategoryService.create_category(
            serializer.validated_data
        )

        response_serializer = self.get_serializer(category)

        return Response(
            response_serializer.data,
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

        updated_category = CategoryService.update_category(
            category,
            serializer.validated_data
        )

        return Response(
            self.get_serializer(updated_category).data,
            status=status.HTTP_200_OK
        )
