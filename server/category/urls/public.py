
from rest_framework.routers import DefaultRouter

from ..views.public import CategoryPublicViewSet


router = DefaultRouter()

router.register(
    "categories",
    CategoryPublicViewSet,
    basename="public-category"
)

urlpatterns = router.urls
