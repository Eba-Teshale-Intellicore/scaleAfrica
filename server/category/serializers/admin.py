from rest_framework import serializers

from ..models.category import Category


class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        # fields = "__all__"
        fields = [
            "id",
            "name",
            "slug",
            "parent",
            "image",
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

    def validate_parent(self, parent):

        if parent is None:
            return parent

        instance = self.instance
        if instance and parent.pk == instance.pk:
            raise serializers.ValidationError(
                "A category cannot be its own parent."
            )

        current = parent
        while current is not None:
            if instance and current.pk == instance.pk:
                raise serializers.ValidationError(
                    "Circular category hierarchy is not allowed."
                )
            current = current.parent

        return parent
