import uuid

from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Q
from django.utils.text import slugify

from cloudinary.models import CloudinaryField


class Category(models.Model):
    class Level(models.TextChoices):
        PRIMARY = "primary", "Primary"
        SECONDARY = "secondary", "Secondary"

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False
    )
    name = models.CharField(
        max_length=100,
        unique=True
    )
    slug = models.SlugField(
        max_length=180,
        unique=True,
        blank=True
    )
    parent = models.ForeignKey(
        "self",
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name="subcategories"
    )
    image = CloudinaryField(
        "category image",
        folder="scaleup/categories",
        blank=True,
        null=True
    )
    is_feature = models.BooleanField(default=False)
    is_active = models.BooleanField(default=False)

    display_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:

        db_table = "categories"
        ordering = ["display_order", "name"]
        indexes = [
            models.Index(
                fields=["parent", "is_active"],
                name="category_parent_active_idx"
            )
        ]
        constraints = [
            models.CheckConstraint(
                condition=(
                    Q(parent__isnull=True) |
                    ~Q(parent=models.F("id"))
                ),
                name="category_not_own_parent"
            )
        ]

    def generate_unique_slug(self):
        base_slug = (
            slugify(self.name) or "category"
        )[:180]

        slug = base_slug
        counter = 1
        while Category.objects.filter(
            slug=slug
        ).exclude(pk=self.pk).exists():
            suffix = f"-{counter}"
            slug = (
                f"{base_slug[:180 - len(suffix)]}"
                f"{suffix}"
            )
            counter += 1
        return slug

    def clean(self):
        super().clean()
        if not self.parent_id:
            return
        if self.pk and self.parent_id == self.pk:
            raise ValidationError({
                "parent": "A category cannot be its own parent."
            })
        parent = self.parent
        if parent.parent_id is not None:
            raise ValidationError({
                "parent": "Only primary categories can be parents."
            })
        if self.pk and self.subcategories.exists():
            raise ValidationError({
                "parent": (
                    "A primary category with secondary "
                    "categories cannot become secondary."
                )
            })

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = self.generate_unique_slug()

        self.full_clean()
        super().save(*args, **kwargs)

    @property
    def level(self):
        return (
            self.Level.PRIMARY
            if self.parent_id is None
            else self.Level.SECONDARY
        )
    @property
    def is_primary(self):
        return self.parent_id is None
    @property
    def is_secondary(self):
        return self.parent_id is not None

    def __str__(self):
        return self.name
