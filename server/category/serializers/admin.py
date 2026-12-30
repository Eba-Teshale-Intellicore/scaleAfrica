
from rest_framework import serializers

from ..models.category import Category


class CategorySerializer(serializers.ModelSerializer):

    level = serializers.ReadOnlyField()
    has_subcategories = serializers.BooleanField(
        read_only=True
    )
    parent_name = serializers.CharField(
        source="parent.name",
        read_only=True,
        allow_null=True
    )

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
            "level",
            "parent",
            "parent_name",
            "has_subcategories",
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
            "level",
            "parent_name",
            "has_subcategories",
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
        if parent.parent_id is not None:
            raise serializers.ValidationError(
                "Only primary categories can be selected as parents."
            )
        if self.instance and parent.pk == self.instance.pk:
            raise serializers.ValidationError(
                "A category cannot be its own parent."
            )
        return parent

    def validate(self, attrs):
        image_file = attrs.get("image_file")
        remove_image = attrs.get("remove_image", False)
        if image_file and remove_image:
            raise serializers.ValidationError({
                "image_file": (
                    "You cannot upload and remove an image "
                    "in the same request."
                )
            })
        instance = self.instance
        if instance and instance.subcategories.exists():
            new_parent = attrs.get(
                "parent",
                instance.parent
            )
            if new_parent is not None:
                raise serializers.ValidationError({
                    "parent": (
                        "A primary category with secondary "
                        "categories cannot become secondary."
                    )
                })
        return attrs
