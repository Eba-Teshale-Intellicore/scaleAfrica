
from rest_framework import serializers

from ..models.category import Category


class CategoryPublicSerializer(serializers.ModelSerializer):

    image = serializers.SerializerMethodField()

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

    def get_image(self, obj):
        if obj.image:
            return obj.image.url
        return None
