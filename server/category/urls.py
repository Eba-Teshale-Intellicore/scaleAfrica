from rest_framework.routers import DefaultRouter

from .views.category_views import CategoryViewSet


router = DefaultRouter()

router.register(
    "categories",
    CategoryViewSet,
    basename="category"
)

urlpatterns = router.urls



# Your endpoints will be:
# HTTP	Endpoint	Operation
# GET	/categories/	List
# POST	/categories/	Create
# GET	/categories/{uuid}/	Retrieve
# PUT	/categories/{uuid}/	Update
# PATCH	/categories/{uuid}/	Partial update
# DELETE	/categories/{uuid}/	Delete


# class ProductService:

#     @staticmethod
#     def publish_product(product):

#         if product.is_published:
#             raise ValidationError(
#                 "Product is already published."
#             )

#         # Additional publishing rules go here.

#         product.is_published = True
#         product.save(
#             update_fields=["is_published", "updated_at"]
#         )

#         return product

# class StartupService:

#     @staticmethod
#     @transaction.atomic
#     def approve_startup(startup, admin):

#         if startup.status == "APPROVED":
#             raise ValidationError(
#                 "Startup is already approved."
#             )

#         startup.status = "APPROVED"
#         startup.approved_by = admin

#         startup.save(
#             update_fields=[
#                 "status",
#                 "approved_by",
#                 "updated_at"
#             ]
#         )

#         return startup