
from rest_framework import serializers

from ..models.category import Category


class CategoryPublicSerializer(serializers.ModelSerializer):

    class Meta:
        model = Category

        fields = [
            "id",
            "name",
            "slug",
            "parent",
            "image",
            "is_feature",
            "display_order",
        ]

        read_only_fields = fields
