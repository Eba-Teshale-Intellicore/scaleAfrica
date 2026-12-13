
from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction

from ..models import Category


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

        # Execute model-level validation.
        category.full_clean()

        # Persist category in PostgreSQL.
        category.save()

        return category

    @staticmethod
    @transaction.atomic
    def update_category(category, validated_data):
        """
        Update an existing category.
        """

        for field, value in validated_data.items():
            setattr(category, field, value)

        category.full_clean()
        category.save()

        return category

    @staticmethod
    @transaction.atomic
    def deactivate_category(category):
        """
        Deactivate a category without deleting it.
        """

        if not category.is_active:
            raise ValidationError(
                "Category is already inactive."
            )

        category.is_active = False
        category.save(update_fields=["is_active", "updated_at"])

        return category
