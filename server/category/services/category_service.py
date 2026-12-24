import logging
import cloudinary.uploader


from django.db import transaction

from ..models.category import Category
from django.core.exceptions import ValidationError

logger = logging.getLogger(__name__)

class CategoryService:
    """
    Business logic for Category management.

    Responsibilities:
    - Create categories.
    - Update categories.
    - Upload category images to Cloudinary.
    - Replace and remove category images.
    - Activate and deactivate categories.
    - Maintain database consistency.
    """

    CLOUDINARY_FOLDER = "scaleup/categories"

    # =====================================================
    # CLOUDINARY OPERATIONS
    # =====================================================

    # @staticmethod
    # def upload_category_image(image_file):
    #     result = cloudinary.uploader.upload(
    #         image_file,
    #         folder=CategoryService.CLOUDINARY_FOLDER,
    #         resource_type="image",
    #     )
    #     return result["public_id"]
    #
    @staticmethod
    def upload_category_image(image_file):
        try:
            logger.info("========== CLOUDINARY UPLOAD STARTED ==========")

            logger.info("Filename: %s", image_file.name)
            logger.info("Content type: %s", image_file.content_type)
            logger.info("File size: %s bytes", image_file.size)

            image_file.seek(0)

            result = cloudinary.uploader.upload(
                image_file,
                folder=CategoryService.CLOUDINARY_FOLDER,
                resource_type="image",
            )

            logger.info("Cloudinary upload response: %s", {
                "public_id": result.get("public_id"),
                "format": result.get("format"),
                "resource_type": result.get("resource_type"),
            })

            public_id = result.get("public_id")

            if not public_id:
                raise ValueError("Cloudinary did not return a public_id.")

            logger.info("========== CLOUDINARY UPLOAD SUCCESS ==========")

            return public_id

        except Exception:
            logger.exception("========== CLOUDINARY UPLOAD FAILED ==========")
            raise



    @staticmethod
    def delete_category_image(public_id):
        if not public_id:
            return
        try:
            cloudinary.uploader.destroy(
                public_id,
                resource_type="image",
                invalidate=True,
            )
        except Exception:
            logger.exception(
                "Failed to delete Cloudinary image: %s",
                public_id,
            )

    # =====================================================
    # CREATE CATEGORY
    # =====================================================
#
#     @staticmethod
#     @transaction.atomic
#     def create_category(validated_data):
#
#         validated_data = validated_data.copy()
#         image_file = validated_data.pop(
#             "image_file",
#             None
#         )
#         remove_image = validated_data.pop(
#             "remove_image",
#             False
#         )
#         if remove_image and image_file:
#             raise ValidationError(
#                 "Cannot upload and remove an image simultaneously."
#             )
#         category = Category(**validated_data)
#         uploaded_public_id = None
#         try:
#             if image_file:
#                 uploaded_public_id = (
#                     CategoryService.upload_category_image(
#                         image_file
#                     )
#                 )
#                 category.image = uploaded_public_id
#             category.full_clean()
#             category.save()
#
#         except Exception:
#             if uploaded_public_id:
#                 CategoryService.delete_category_image(
#                     uploaded_public_id
#                 )
#             raise
#         return category

    @staticmethod
    @transaction.atomic
    def create_category(validated_data):

        logger.info("CATEGORY CREATION: START")

        validated_data = validated_data.copy()

        image_file = validated_data.pop("image_file", None)
        validated_data.pop("remove_image", False)

        category = Category(**validated_data)

        uploaded_public_id = None

        try:
            if image_file:
                logger.info("CATEGORY CREATION: UPLOADING IMAGE")

                uploaded_public_id = (
                    CategoryService.upload_category_image(image_file)
                )

                logger.info("CATEGORY CREATION: ASSIGNING IMAGE")

                category.image = uploaded_public_id

            logger.info("CATEGORY CREATION: FULL CLEAN")

            category.full_clean()

            logger.info("CATEGORY CREATION: SAVING DATABASE")

            category.save()

            logger.info("CATEGORY CREATION: DATABASE SAVE SUCCESS")

        except Exception:
            logger.exception("CATEGORY CREATION FAILED")

            if uploaded_public_id:
                CategoryService.delete_category_image(uploaded_public_id)

            raise

        return category

    # =====================================================
    # UPDATE CATEGORY
    # =====================================================

    @staticmethod
    @transaction.atomic
    def update_category(category_id, validated_data):

        category = (
            Category.objects
            .select_for_update()
            .get(pk=category_id)
        )

        validated_data = validated_data.copy()
        image_file = validated_data.pop(
            "image_file",
            None
        )
        remove_image = validated_data.pop(
            "remove_image",
            False
        )
        if remove_image and image_file:
            raise ValidationError(
                "Cannot upload and remove an image simultaneously."
            )
        old_public_id = (
            category.image.public_id
            if category.image
            else None
        )
        new_public_id = None
        try:
            # Upload replacement image.
            if image_file:
                new_public_id = (
                    CategoryService.upload_category_image(
                        image_file
                    )
                )
                category.image = new_public_id
            # Remove existing image.
            elif remove_image:
                category.image = None
            # Update remaining fields.
            for field, value in validated_data.items():
                setattr(category, field, value)

            category.full_clean()
            category.save()

        except Exception:
            # Clean up newly uploaded image if DB update fails.
            if new_public_id:
                CategoryService.delete_category_image(
                    new_public_id
                )

            raise
        # Delete previous image only after DB commit.
        if old_public_id and (
            new_public_id or remove_image
        ):
            transaction.on_commit(
                lambda: CategoryService.delete_category_image(
                    old_public_id
                )
            )
        return category

    # =====================================================
    # CATEGORY STATUS
    # =====================================================
    @staticmethod
    @transaction.atomic
    def set_category_active(category_id, is_active):

        category = (
            Category.objects
            .select_for_update()
            .get(pk=category_id)
        )

        category.is_active = is_active
        category.full_clean()
        category.save(
            update_fields=[
                "is_active",
                "updated_at",
            ]
        )
        return category

    @staticmethod
    def deactivate_category(category_id):
        return CategoryService.set_category_active(
            category_id,
            False,
        )
    @staticmethod
    def activate_category(category_id):

        return CategoryService.set_category_active(
            category_id,
            True,
        )
