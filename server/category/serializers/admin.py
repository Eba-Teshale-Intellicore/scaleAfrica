from rest_framework import serializers

from ..models.category import Category


class CategorySerializer(serializers.ModelSerializer):

    image_file = serializers.ImageField(
        write_only=True,
        required=False,
        allow_null=True
    )
    image_url = serializers.SerializerMethodField()
    remove_image = serializers.BooleanField(
        write_only=True,
        required=False,
        default=False
    )

    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "slug",
            "parent",
            "image_file",
            "remove_image",
            "image_url",
            "is_feature",
            "is_active",
            "display_order",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "slug",
            "created_at",
            "updated_at",
        ]

    def get_image_url(self, obj):
        if obj.image:
            return obj.image.url
        return None

    def validate_parent(self, parent):
        if parent is None:
            return parent
        instance = self.instance
        current = parent

        while current is not None:
            if instance and current.pk == instance.pk:
                raise serializers.ValidationError(
                    "Circular category hierarchy is not allowed."
                )
            current = current.parent
        return parent

    def validate(self, attrs):

        if attrs.get("image_file") and attrs.get("remove_image"):
            raise serializers.ValidationError({
                "image_file": (
                    "You cannot upload and remove an image "
                    "in the same request."
                )
            })

        return attrs
