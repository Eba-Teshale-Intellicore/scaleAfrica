import django_filters

from ..models.category import Category


class CategoryFilter(django_filters.FilterSet):
    name = django_filters.CharFilter(field_name="name",lookup_expr="icontains")
    parent = django_filters.UUIDFilter(field_name="parent_id")
    is_feature = django_filters.BooleanFilter()
    level = django_filters.ChoiceFilter(choices=Category.Level.choices,method="filter_level")
    def filter_level(self, queryset, name, value):
        if value == Category.Level.PRIMARY:
            return queryset.filter(parent__isnull=True)
        if value == Category.Level.SECONDARY:
            return queryset.filter(parent__isnull=False)
        return queryset

    class Meta:
        model = Category
        fields = [
            "name",
            "parent",
            "is_feature",
            "level",
        ]
