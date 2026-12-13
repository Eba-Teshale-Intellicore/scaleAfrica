
from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from ..models.category import Category
from ..serializers.public import CategoryPublicSerializer


class CategoryPublicViewSet(viewsets.ReadOnlyModelViewSet):

    serializer_class = CategoryPublicSerializer

    permission_classes = [AllowAny]

    queryset = Category.objects.filter(is_active=True)

    def get_queryset(self):

        return (
            Category.objects
            .filter(is_active=True)
            .select_related("parent")
        )
