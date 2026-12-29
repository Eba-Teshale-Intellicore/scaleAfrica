from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.filters import (SearchFilter,OrderingFilter,)

from django_filters.rest_framework import DjangoFilterBackend

from ..models.category import Category
from ..serializers.public import CategoryPublicSerializer
from ..filters.categories import CategoryFilter


class CategoryPublicListAPIView(generics.ListAPIView):

    permission_classes = [AllowAny]
    serializer_class = CategoryPublicSerializer
    queryset = Category.objects.filter(is_active=True).select_related("parent")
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


class CategoryPublicDetailAPIView(generics.RetrieveAPIView):

    permission_classes = [AllowAny]
    serializer_class = CategoryPublicSerializer
    queryset = Category.objects.filter(
        is_active=True
    ).select_related("parent")
