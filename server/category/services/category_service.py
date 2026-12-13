from django.db import transaction

from ..models.category import Category


class CategoryService:

    @staticmethod
    @transaction.atomic
    def create_category(validated_data):
        """
        Create a new category.

        Args:
            validated_data: Serializer-validated category data.

        Returns:
            Category: The newly created category.
        """

        category = Category(**validated_data)

        if not category.slug:
            category.slug = category.generate_unique_slug()

        category.full_clean()
        category.save()

        return category

    @staticmethod
    @transaction.atomic
    def update_category(category_id, validated_data):

        category = Category.objects.select_for_update().get(
            pk=category_id
        )

        for field, value in validated_data.items():
            setattr(category, field, value)

        if not category.slug:
            category.slug = category.generate_unique_slug()

        category.full_clean()
        category.save()

        return category

    @staticmethod
    @transaction.atomic
    def set_category_active(category_id, is_active):

        category = Category.objects.select_for_update().get(
            pk=category_id
        )

        category.is_active = is_active

        category.full_clean()
        category.save(
            update_fields=["is_active", "updated_at"]
        )

        return category

    @staticmethod
    @transaction.atomic
    def deactivate_category(category_id):
        """
        Deactivate a category without deleting it.
        """
        return CategoryService.set_category_active(
            category_id,
            False
        )

    @staticmethod
    @transaction.atomic
    def activate_category(category_id):
        """
        activate a category.
        """
        return CategoryService.set_category_active(
            category_id,
            True
        )
