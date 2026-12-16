from django.urls import path

from ..views.public import (
    CategoryPublicListAPIView,
    CategoryPublicDetailAPIView,
)


urlpatterns = [
    path(
        "categories/",
        CategoryPublicListAPIView.as_view(),
        name="public-category-list"
    ),

    path(
        "categories/<uuid:pk>/",
        CategoryPublicDetailAPIView.as_view(),
        name="public-category-detail"
    ),
]
