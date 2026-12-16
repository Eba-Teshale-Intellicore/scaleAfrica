from rest_framework.routers import DefaultRouter

from ..views.admin import CategoryViewSet


router = DefaultRouter()

router.register(
    "categories",
    CategoryViewSet,
    basename="admin-category"
)

urlpatterns = router.urls
