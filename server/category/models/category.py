import uuid
from django.core.exceptions import ValidationError
from django.db import models
from django.utils.text import slugify


class Category(models.Model):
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
        max_length=120,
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

    image = models.URLField(blank=True)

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

    def generate_unique_slug(self):

        base_slug = slugify(self.name) or "category"
        slug = base_slug
        counter = 1

        while Category.objects.filter(slug=slug).exclude(
            pk=self.pk
        ).exists():

            suffix = f"-{counter}"
            slug = f"{base_slug[:120 - len(suffix)]}{suffix}"
            counter += 1

        return slug
    def clean(self):

        super().clean()
        if self.parent_id is None:
            return

        if self.pk and self.parent_id == self.pk:
            raise ValidationError({
                "parent": "A category cannot be its own parent."
            })

        current = self.parent
        while current is not None:
            if self.pk and current.pk == self.pk:
                raise ValidationError({
                    "parent": "Circular category hierarchy is not allowed."
                })
            current = current.parent

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = self.generate_unique_slug()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name
