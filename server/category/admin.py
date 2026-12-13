from django.contrib import admin

# Register your models here.

from .models.category import Category


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):

    list_display = [
        "name",
        "parent",
        "is_feature",
        "is_active",
        "display_order",
        "created_at",
    ]

    list_filter = [
        "is_active",
        "is_feature",
        "created_at",
    ]

    search_fields = [
        "name",
        "slug",
    ]

    readonly_fields = [
        "id",
        "slug",
        "created_at",
        "updated_at",
    ]

    ordering = [
        "display_order",
        "name",
    ]

    list_editable = [
        "is_active",
        "is_feature",
        "display_order",
    ]

    list_per_page = 25
