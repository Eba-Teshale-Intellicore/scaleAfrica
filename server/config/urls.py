"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import include, path

urlpatterns = [

    path("admin/", admin.site.urls),

    path(
        "api/v1/",
        include("category.urls.public")
    ),

    path(
        "api/v1/<uuid:admin_uuid>/admin/",
        include("category.urls.admin")
    ),
]

#
#
# import uuid
# from django.core.exceptions import ValidationError
# from django.db import models
# from django.utils.text import slugify
#
#
# class Category(models.Model):
#     id = models.UUIDField(
#         primary_key=True,
#         default=uuid.uuid4,
#         editable=False
#     )
#     name = models.CharField(
#         max_length=100,
#         unique=True
#     )
#     slug = models.SlugField(
#         max_length=120,
#         unique=True,
#         blank=True
#     )
#     parent = models.ForeignKey(
#         "self",
#         on_delete=models.PROTECT,
#         null=True,
#         blank=True,
#         related_name="subcategories"
#     )
#
#     image = models.URLField(blank=True)
#
#     is_feature = models.BooleanField(default=False)
#     is_active = models.BooleanField(default=False)
#
#     display_order = models.PositiveIntegerField(default=0)
#
#     created_at = models.DateTimeField(auto_now_add=True)
#     updated_at = models.DateTimeField(auto_now=True)
#
#     class Meta:
#         db_table = "categories"
#         ordering = ["display_order", "name"]
#         indexes = [
#             models.Index(
#                 fields=["parent", "is_active"],
#                 name="category_parent_active_idx"
#             )
#         ]
#
#     def generate_unique_slug(self):
#
#         base_slug = slugify(self.name) or "category"
#         slug = base_slug
#         counter = 1
#
#         while Category.objects.filter(slug=slug).exclude(
#             pk=self.pk
#         ).exists():
#
#             suffix = f"-{counter}"
#             slug = f"{base_slug[:120 - len(suffix)]}{suffix}"
#             counter += 1
#
#         return slug
#     def clean(self):
#
#         super().clean()
#         if self.parent_id is None:
#             return
#
#         if self.pk and self.parent_id == self.pk:
#             raise ValidationError({
#                 "parent": "A category cannot be its own parent."
#             })
#
#         current = self.parent
#         while current is not None:
#             if self.pk and current.pk == self.pk:
#                 raise ValidationError({
#                     "parent": "Circular category hierarchy is not allowed."
#                 })
#             current = current.parent
#
#     def save(self, *args, **kwargs):
#         if not self.slug:
#             self.slug = self.generate_unique_slug()
#         super().save(*args, **kwargs)
#
#     def __str__(self):
#         return self.name
# and
# from rest_framework import serializers
#
# from ..models.category import Category
#
#
# class CategorySerializer(serializers.ModelSerializer):
#
#     class Meta:
#         model = Category
#         # fields = "__all__"
#         fields = [
#             "id",
#             "name",
#             "slug",
#             "parent",
#             "image",
#             "is_feature",
#             "is_active",
#             "display_order",
#             "created_at",
#             "updated_at",
#         ]
#
#         read_only_fields = [
#             "id",
#             "slug",
#             "created_at",
#             "updated_at",
#         ]
#
#     def validate_parent(self, parent):
#
#         if parent is None:
#             return parent
#
#         instance = self.instance
#         if instance and parent.pk == instance.pk:
#             raise serializers.ValidationError(
#                 "A category cannot be its own parent."
#             )
#
#         current = parent
#         while current is not None:
#             if instance and current.pk == instance.pk:
#                 raise serializers.ValidationError(
#                     "Circular category hierarchy is not allowed."
#                 )
#             current = current.parent
#
#         return parent
# and
# from django.db import transaction
#
# from ..models.category import Category
#
#
# class CategoryService:
#
#     @staticmethod
#     @transaction.atomic
#     def create_category(validated_data):
#         """
#         Create a new category.
#
#         Args:
#             validated_data: Serializer-validated category data.
#
#         Returns:
#             Category: The newly created category.
#         """
#
#         category = Category(**validated_data)
#
#         if not category.slug:
#             category.slug = category.generate_unique_slug()
#
#         category.full_clean()
#         category.save()
#
#         return category
#
#     @staticmethod
#     @transaction.atomic
#     def update_category(category_id, validated_data):
#
#         category = Category.objects.select_for_update().get(
#             pk=category_id
#         )
#
#         for field, value in validated_data.items():
#             setattr(category, field, value)
#
#         if not category.slug:
#             category.slug = category.generate_unique_slug()
#
#         category.full_clean()
#         category.save()
#
#         return category
#
#     @staticmethod
#     @transaction.atomic
#     def set_category_active(category_id, is_active):
#
#         category = Category.objects.select_for_update().get(
#             pk=category_id
#         )
#
#         category.is_active = is_active
#
#         category.full_clean()
#         category.save(
#             update_fields=["is_active", "updated_at"]
#         )
#
#         return category
#
#     @staticmethod
#     @transaction.atomic
#     def deactivate_category(category_id):
#         """
#         Deactivate a category without deleting it.
#         """
#         return CategoryService.set_category_active(
#             category_id,
#             False
#         )
#
#     @staticmethod
#     @transaction.atomic
#     def activate_category(category_id):
#         """
#         activate a category.
#         """
#         return CategoryService.set_category_active(
#             category_id,
#             True
#         )
# and
# from rest_framework.routers import DefaultRouter
#
# from ..views.admin import CategoryViewSet
#
# router = DefaultRouter()
#
# router.register(
#     "categories",
#     CategoryViewSet,
#     basename="admin-category"
# )
#
# urlpatterns = router.urls
# and
#
# from django.core.exceptions import ValidationError as DjangoValidationError
# from django.db import IntegrityError
#
# from rest_framework import serializers, status, viewsets
# from rest_framework.decorators import action
# from rest_framework.permissions import IsAdminUser
# from rest_framework.response import Response
#
# from ..models.category import Category
# from ..serializers.admin import CategorySerializer
# from ..services.category_service import CategoryService
# from ..permissions import AdminAPIUUIDPermission
#
# class CategoryViewSet(viewsets.ModelViewSet):
#
#     queryset = Category.objects.all()
#     serializer_class = CategorySerializer
#     permission_classes = [
#         IsAdminUser,
#         AdminAPIUUIDPermission,
#     ]
#
#     def get_queryset(self):
#         return Category.objects.select_related(
#             "parent"
#         ).all()
#
#     def handle_service_error(self, error):
#         if isinstance(error, DjangoValidationError):
#             if hasattr(error, "message_dict"):
#                 detail = error.message_dict
#             else:
#                 detail = error.messages
#             raise serializers.ValidationError(detail)
#
#         if isinstance(error, IntegrityError):
#             raise serializers.ValidationError(
#                 "The category conflicts with existing database data."
#             )
#
#         raise error
#
#     def create(self, request, *args, **kwargs):
#         serializer = self.get_serializer(data=request.data)
#         serializer.is_valid(raise_exception=True)
#         try:
#             category = CategoryService.create_category(
#                 serializer.validated_data
#             )
#         except (DjangoValidationError, IntegrityError) as error:
#             self.handle_service_error(error)
#
#         return Response(
#             self.get_serializer(category).data,
#             status=status.HTTP_201_CREATED
#         )
#
#     def update(self, request, *args, **kwargs):
#         partial = kwargs.pop("partial", False)
#         category = self.get_object()
#         serializer = self.get_serializer(
#             category,
#             data=request.data,
#             partial=partial
#         )
#
#         serializer.is_valid(raise_exception=True)
#
#         try:
#             updated_category = CategoryService.update_category(
#                 category.pk,
#                 serializer.validated_data
#             )
#         except (DjangoValidationError, IntegrityError) as error:
#             self.handle_service_error(error)
#
#         return Response(
#             self.get_serializer(updated_category).data,
#             status=status.HTTP_200_OK
#         )
#
#     def destroy(self, request, *args, **kwargs):
#         category = self.get_object()
#         try:
#             CategoryService.deactivate_category(category.pk)
#         except (DjangoValidationError, IntegrityError) as error:
#             self.handle_service_error(error)
#
#         return Response(status=status.HTTP_204_NO_CONTENT)
#
#     @action(
#         detail=True,
#         methods=["post"],
#         url_path="activate"
#     )
#     def activate(self, request, pk=None):
#         category = self.get_object()
#         try:
#             category = CategoryService.activate_category(
#                 category.pk
#             )
#         except (DjangoValidationError, IntegrityError) as error:
#             self.handle_service_error(error)
#
#         return Response(
#             self.get_serializer(category).data,
#             status=status.HTTP_200_OK
#         )
# and
# from django.conf import settings
#
# from rest_framework.exceptions import NotFound
# from rest_framework.permissions import BasePermission
#
#
# class AdminAPIUUIDPermission(BasePermission):
#
#     def has_permission(self, request, view):
#         admin_uuid = view.kwargs.get("admin_uuid")
#         expected_uuid = settings.ADMIN_API_UUID
#         if admin_uuid != expected_uuid:
#             raise NotFound()
#
#         return True
#
# and
# from django.contrib import admin
# from django.urls import include, path
#
# urlpatterns = [
#
#     path("admin/", admin.site.urls),
#
#     path(
#         "api/v1/<uuid:admin_uuid>/admin/",
#         include("category.urls.admin")
#     ),
# ]
# and
# Depend on this give me the Frontend workflows working the post, get, and others depend all Django structure and How to Connect this to Next js (tsx) ??
#
#
#
#





# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
# ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
#
#
# #
# #
# # # **Connecting Django Category API to Next.js (TypeScript)**
#
# Your Django implementation follows a good layered architecture:
#
# 1. **Model:** Defines the category database structure and relationships.
# 2. **Serializer:** Validates incoming and outgoing API data.
# 3. **Service:** Handles category business logic.
# 4. **ViewSet:** Exposes CRUD operations and custom actions.
# 5. **Router:** Automatically generates API endpoints.
# 6. **Permission:** Protects admin endpoints using authentication and your admin UUID.
#
# Now let's connect this architecture to Next.js using TypeScript (TSX), Axios, TanStack Query, and React Hook Form.
#
# The objective is to build a complete Category Management Dashboard.
#
# ## **1. Understand your Django API endpoints**
#
# Your URL configuration:
#
# ```
# path(    "api/v1/<uuid:admin_uuid>/admin/",    include("category.urls.admin"))
# ```
#
# Your router:
#
# ```
# router.register(    "categories",    CategoryViewSet,    basename="admin-category")
# ```
#
# Therefore, your API endpoints are:
#
# | Method | Endpoint                     | Purpose                    |
# | ------ | ---------------------------- | -------------------------- |
# | GET    | `/categories/`               | Get all categories         |
# | POST   | `/categories/`               | Create category            |
# | GET    | `/categories/{id}/`          | Get category details       |
# | PUT    | `/categories/{id}/`          | Update all editable fields |
# | PATCH  | `/categories/{id}/`          | Update selected fields     |
# | DELETE | `/categories/{id}/`          | Deactivate category        |
# | POST   | `/categories/{id}/activate/` | Activate category          |
#
# The complete base URL is:
#
# ```
# http://127.0.0.1:8000/api/v1/{ADMIN_UUID}/admin/categories/
# ```
#
# **Important:** Your `DELETE` endpoint does not permanently delete a category. It changes `is_active` to `false`.
#
# Similarly, your `activate` endpoint changes `is_active` to `true`.
#
# This is called soft deletion or soft deactivation.
#
# ## **2. Understand the frontend workflow**
#
# Here is the workflow your Next.js application should implement.
#
# **Category Management Workflow**
#
# **Next.js Admin Dashboard**
#
# Category Management Page
#
# **GET**
#
# Fetch categories
#
# **POST**
#
# Create category
#
# **PATCH**
#
# Update category
#
# **DELETE**
#
# Deactivate category
#
# **Django REST Framework**
#
# ViewSet → Service → Model → PostgreSQL
#
# **JSON Response**
#
# TanStack Query updates the frontend
#
# Your frontend should support these operations:
#
# - Display all categories.
# - Search and filter categories.
# - Create a new category.
# - Edit existing categories.
# - Select a parent category.
# - Activate and deactivate categories.
# - Display category hierarchy.
# - Display loading, error, and success states.
#
# ## **3. Define your Next.js project structure**
#
# I recommend separating API communication, types, hooks, and UI components.
#
# ```
# src/
# ├── app/
# │   └── (dashboard)/
# │       └── dashboard/
# │           └── categories/
# │               ├── page.tsx
# │               ├── create/
# │               │   └── page.tsx
# │               └── [id]/
# │                   └── edit/
# │                       └── page.tsx
# │
# ├── components/
# │   └── categories/
# │       ├── category-table.tsx
# │       ├── category-form.tsx
# │       ├── category-status.tsx
# │       └── category-actions.tsx
# │
# ├── lib/
# │   ├── api/
# │   │   ├── axios.ts
# │   │   └── category-api.ts
# │   └── queries/
# │       └── category-queries.ts
# │
# └── types/
#     └── category.ts
# ```
#
# This structure separates responsibilities:
#
# | Layer      | Responsibility                |
# | ---------- | ----------------------------- |
# | Types      | TypeScript interfaces         |
# | Axios      | HTTP configuration            |
# | API        | Django endpoint communication |
# | Queries    | TanStack Query operations     |
# | Components | Reusable UI                   |
# | Pages      | Frontend routing              |
#
# ## **4. Configure environment variables**
#
# Create `.env.local`:
#
# ```
# NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1
# NEXT_PUBLIC_ADMIN_UUID=your-admin-uuid
# ```
#
# For example, your complete endpoint will be:
#
# ```
# http://127.0.0.1:8000/api/v1/your-admin-uuid/admin/categories/
# ```
#
# For production, replace the API URL with your deployed Django backend.
#
# **Security note:** `NEXT_PUBLIC_ADMIN_UUID` is visible to browser users. Treat this UUID as a routing parameter, not a password or authentication mechanism. Your actual protection must come from authenticated staff permissions, HTTPS, and appropriate backend authorization.
#
# ## **5. Create TypeScript interfaces**
#
# File: `src/types/category.ts`
#
# Your Django serializer returns these fields:
#
# ```
# {
#   "id": "8b8d1d1f-2d32-4c91-8f5a-7f31d2a1a123",
#   "name": "Artificial Intelligence",
#   "slug": "artificial-intelligence",
#   "parent": null,
#   "image": "https://example.com/ai.png",
#   "is_feature": true,
#   "is_active": true,
#   "display_order": 1,
#   "created_at": "2026-12-13T10:00:00Z",
#   "updated_at": "2026-12-13T10:00:00Z"
# }
# ```
#
# Create the interface:
#
# ```
# export interface Category {
#   id: string;
#   name: string;
#   slug: string;
#   parent: string | null;
#   image: string;
#   is_feature: boolean;
#   is_active: boolean;
#   display_order: number;
#   created_at: string;
#   updated_at: string;
# }
#
# export interface CategoryCreateInput {
#   name: string;
#   parent: string | null;
#   image: string;
#   is_feature: boolean;
#   is_active: boolean;
#   display_order: number;
# }
#
# export type CategoryUpdateInput =
#   Partial<CategoryCreateInput>;
# ```
#
# Why is `parent` a string?
#
# Because your Django `parent` field is a ForeignKey referencing another category's UUID.
#
# For example:
#
# ```
# {
#   "name": "Machine Learning",
#   "parent": "8b8d1d1f-2d32-4c91-8f5a-7f31d2a1a123",
#   "image": "",
#   "is_feature": true,
#   "is_active": true,
#   "display_order": 2
# }
# ```
#
# To create a main category, use:
#
# ```
# {
#   "name": "Artificial Intelligence",
#   "parent": null,
#   "image": "",
#   "is_feature": true,
#   "is_active": true,
#   "display_order": 1
# }
# ```
#
# ## **6. Configure Axios**
#
# File: `src/lib/api/axios.ts`
#
# ```
# import axios from "axios";
#
# const API_URL = process.env.NEXT_PUBLIC_API_URL;
#
# const ADMIN_UUID = process.env.NEXT_PUBLIC_ADMIN_UUID;
#
# if (!API_URL || !ADMIN_UUID) {
#   throw new Error("Missing API environment variables");
# }
#
# export const api = axios.create({
#   baseURL: `${API_URL}/${ADMIN_UUID}/admin/`,
#   withCredentials: true,
#   headers: {
#     "Content-Type": "application/json",
#   },
# });
# ```
#
# Now your Axios instance automatically uses:
#
# ```
# /api/v1/{ADMIN_UUID}/admin/
# ```
#
# You don't need to repeat this URL in every request.
#
# `withCredentials: true` is useful if your Django authentication uses HTTP-only cookies, as in your existing authentication architecture.
#
# Make sure Django CORS and CSRF settings support your deployed frontend origin.
#
# ## **7. Create the Category API service**
#
# File: `src/lib/api/category-api.ts`
#
# This file communicates directly with your Django endpoints.
#
# ```
# import { api } from "./axios";
#
# import {
#   Category,
#   CategoryCreateInput,
#   CategoryUpdateInput,
# } from "@/types/category";
#
# export const categoryApi = {
#
#   // GET: All categories
#   getAll: async (): Promise<Category[]> => {
#     const response = await api.get("categories/");
#
#     return Array.isArray(response.data)
#       ? response.data
#       : response.data.results;
#   },
#
#   // GET: Single category
#   getById: async (id: string): Promise<Category> => {
#     const response = await api.get(
#       `categories/${id}/`
#     );
#
#     return response.data;
#   },
#
#   // POST: Create category
#   create: async (
#     data: CategoryCreateInput
#   ): Promise<Category> => {
#     const response = await api.post(
#       "categories/",
#       data
#     );
#
#     return response.data;
#   },
#
#   // PUT: Replace editable category fields
#   update: async (
#     id: string,
#     data: CategoryCreateInput
#   ): Promise<Category> => {
#     const response = await api.put(
#       `categories/${id}/`,
#       data
#     );
#
#     return response.data;
#   },
#
#   // PATCH: Update selected fields
#   partialUpdate: async (
#     id: string,
#     data: CategoryUpdateInput
#   ): Promise<Category> => {
#     const response = await api.patch(
#       `categories/${id}/`,
#       data
#     );
#
#     return response.data;
#   },
#
#   // DELETE: Deactivate category
#   deactivate: async (id: string): Promise<void> => {
#     await api.delete(`categories/${id}/`);
#   },
#
#   // POST: Activate category
#   activate: async (id: string): Promise<Category> => {
#     const response = await api.post(
#       `categories/${id}/activate/`
#     );
#
#     return response.data;
#   },
# };
# ```
#
# One important detail: the `getAll` implementation above supports both ordinary DRF list responses and standard paginated DRF responses. If you configure a custom pagination format, adjust this response handling accordingly.
#
# ## **8. Configure TanStack Query**
#
# Why use TanStack Query?
#
# Because it manages server state, caching, loading states, error handling, and automatic refetching.
#
# File: `src/lib/queries/category-queries.ts`
#
# ```
# import {
#   useQuery,
#   useMutation,
#   useQueryClient,
# } from "@tanstack/react-query";
#
# import { categoryApi } from "@/lib/api/category-api";
#
# import {
#   CategoryCreateInput,
#   CategoryUpdateInput,
# } from "@/types/category";
#
# export const categoryKeys = {
#   all: ["categories"] as const,
#
#   lists: () => [...categoryKeys.all, "list"] as const,
#
#   detail: (id: string) =>
#     [...categoryKeys.all, "detail", id] as const,
# };
#
#
# // GET ALL
# export function useCategories() {
#   return useQuery({
#     queryKey: categoryKeys.lists(),
#     queryFn: categoryApi.getAll,
#   });
# }
#
#
# // GET ONE
# export function useCategory(id: string) {
#   return useQuery({
#     queryKey: categoryKeys.detail(id),
#     queryFn: () => categoryApi.getById(id),
#     enabled: Boolean(id),
#   });
# }
#
#
# // CREATE
# export function useCreateCategory() {
#   const queryClient = useQueryClient();
#
#   return useMutation({
#     mutationFn: (data: CategoryCreateInput) =>
#       categoryApi.create(data),
#
#     onSuccess: () => {
#       queryClient.invalidateQueries({
#         queryKey: categoryKeys.all,
#       });
#     },
#   });
# }
#
#
# // UPDATE
# export function useUpdateCategory() {
#   const queryClient = useQueryClient();
#
#   return useMutation({
#     mutationFn: ({
#       id,
#       data,
#     }: {
#       id: string;
#       data: CategoryCreateInput;
#     }) => categoryApi.update(id, data),
#
#     onSuccess: (_, variables) => {
#       queryClient.invalidateQueries({
#         queryKey: categoryKeys.all,
#       });
#
#       queryClient.invalidateQueries({
#         queryKey: categoryKeys.detail(variables.id),
#       });
#     },
#   });
# }
#
#
# // PARTIAL UPDATE
# export function usePatchCategory() {
#   const queryClient = useQueryClient();
#
#   return useMutation({
#     mutationFn: ({
#       id,
#       data,
#     }: {
#       id: string;
#       data: CategoryUpdateInput;
#     }) => categoryApi.partialUpdate(id, data),
#
#     onSuccess: (_, variables) => {
#       queryClient.invalidateQueries({
#         queryKey: categoryKeys.all,
#       });
#
#       queryClient.invalidateQueries({
#         queryKey: categoryKeys.detail(variables.id),
#       });
#     },
#   });
# }
#
#
# // DEACTIVATE
# export function useDeactivateCategory() {
#   const queryClient = useQueryClient();
#
#   return useMutation({
#     mutationFn: categoryApi.deactivate,
#
#     onSuccess: () => {
#       queryClient.invalidateQueries({
#         queryKey: categoryKeys.all,
#       });
#     },
#   });
# }
#
#
# // ACTIVATE
# export function useActivateCategory() {
#   const queryClient = useQueryClient();
#
#   return useMutation({
#     mutationFn: categoryApi.activate,
#
#     onSuccess: (_, id) => {
#       queryClient.invalidateQueries({
#         queryKey: categoryKeys.all,
#       });
#
#       queryClient.invalidateQueries({
#         queryKey: categoryKeys.detail(id),
#       });
#     },
#   });
# }
# ```
#
# Your frontend now has reusable hooks for every Django endpoint.
#
# ## **9. Set up TanStack Query Provider**
#
# If you haven't already configured TanStack Query, create:
#
# File: `src/components/providers/query-provider.tsx`
#
# ```
# "use client";
#
# import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
# import { useState } from "react";
#
# export function QueryProvider({
#   children,
# }: {
#   children: React.ReactNode;
# }) {
#   const [queryClient] = useState(
#     () =>
#       new QueryClient({
#         defaultOptions: {
#           queries: {
#             staleTime: 60 * 1000,
#             retry: 1,
#             refetchOnWindowFocus: false,
#           },
#         },
#       })
#   );
#
#   return (
#     <QueryClientProvider client={queryClient}>
#       {children}
#     </QueryClientProvider>
#   );
# }
# ```
#
# Add it to your root layout or your existing dashboard provider composition:
#
# ```
# import { QueryProvider } from "@/components/providers/query-provider";
#
# export default function RootLayout({
#   children,
# }: Readonly<{
#   children: React.ReactNode;
# }>) {
#   return (
#     <html lang="en">
#       <body>
#         <QueryProvider>
#           {children}
#         </QueryProvider>
#       </body>
#     </html>
#   );
# }
# ```
#
# If you already have a Query Provider, reuse it instead of creating another one.
#
# ## **10. Build the Category Management page**
#
# File: `src/app/(dashboard)/dashboard/categories/page.tsx`
#
# This page will:
#
# - Fetch all categories.
# - Display categories in a table.
# - Show active/inactive status.
# - Allow activation and deactivation.
# - Navigate to create and edit pages.
#
# ```
#
# "use client";
#
# import Link from "next/link";
# import {
#   useCategories,
#   useDeactivateCategory,
#   useActivateCategory,
# } from "@/lib/queries/category-queries";
#
# export default function CategoriesPage() {
#   const { data: categories, isLoading, isError } =
#     useCategories();
#
#   const deactivate = useDeactivateCategory();
#   const activate = useActivateCategory();
#
#   if (isLoading) {
#     return <div>Loading categories...</div>;
#   }
#
#   if (isError) {
#     return <div>Failed to load categories.</div>;
#   }
#
#   return (
#     <main className="p-6 space-y-6">
#       <div className="flex justify-between items-center">
#         <div>
#           <h1 className="text-2xl font-bold">
#             Categories
#           </h1>
#           <p className="text-gray-500">
#             Manage your categories and subcategories.
#           </p>
#         </div>
#
#         <Link
#           href="/dashboard/categories/create"
#           className="bg-black text-white px-4 py-2 rounded-lg"
#         >
#           Create Category
#         </Link>
#       </div>
#
#       <div className="border rounded-xl overflow-x-auto">
#         <table className="w-full text-sm">
#           <thead className="bg-gray-100">
#             <tr>
#               <th className="p-4 text-left">Name</th>
#               <th className="p-4 text-left">Slug</th>
#               <th className="p-4 text-left">Parent</th>
#               <th className="p-4 text-left">Featured</th>
#               <th className="p-4 text-left">Status</th>
#               <th className="p-4 text-left">Actions</th>
#             </tr>
#           </thead>
#
#           <tbody>
#             {categories?.map((category) => {
#               const parent = categories.find(
#                 (item) => item.id === category.parent
#               );
#
#               return (
#                 <tr key={category.id} className="border-t">
#                   <td className="p-4 font-medium">
#                     {category.name}
#                   </td>
#
#                   <td className="p-4 text-gray-500">
#                     {category.slug}
#                   </td>
#
#                   <td className="p-4">
#                     {parent?.name ?? "Main category"}
#                   </td>
#
#                   <td className="p-4">
#                     {category.is_feature ? "Yes" : "No"}
#                   </td>
#
#                   <td className="p-4">
#                     <span
#                       className={
#                         category.is_active
#                           ? "text-green-600"
#                           : "text-red-600"
#                       }
#                     >
#                       {category.is_active
#                         ? "Active"
#                         : "Inactive"}
#                     </span>
#                   </td>
#
#                   <td className="p-4 space-x-3">
#                     <Link
#                       href={`/dashboard/categories/${category.id}/edit`}
#                       className="text-blue-600"
#                     >
#                       Edit
#                     </Link>
#
#                     {category.is_active ? (
#                       <button
#                         onClick={() =>
#                           deactivate.mutate(category.id)
#                         }
#                         disabled={deactivate.isPending}
#                         className="text-red-600"
#                       >
#                         Deactivate
#                       </button>
#                     ) : (
#                       <button
#                         onClick={() =>
#                           activate.mutate(category.id)
#                         }
#                         disabled={activate.isPending}
#                         className="text-green-600"
#                       >
#                         Activate
#                       </button>
#                     )}
#                   </td>
#                 </tr>
#               );
#             })}
#
#             {categories?.length === 0 && (
#               <tr>
#                 <td colSpan={6} className="p-6 text-center">
#                   No categories found.
#                 </td>
#               </tr>
#             )}
#           </tbody>
#         </table>
#       </div>
#     </main>
#   );
# }
#
# ```
#
# This is a functional starting point. You can later add search, pagination, confirmation dialogs, and toast notifications.
#
# ## **11. Build the Create Category form**
#
# Now we need to implement POST.
#
# File: `src/components/categories/category-form.tsx`
#
# We will use React Hook Form and Zod.
#
# ```
# npm install react-hook-form zod @hookform/resolvers
# ```
#
# Create the form:
#
# ```
#
# "use client";
#
# import { useRouter } from "next/navigation";
# import { useForm } from "react-hook-form";
# import { zodResolver } from "@hookform/resolvers/zod";
# import { z } from "zod";
#
# import { useCategories, useCreateCategory } from "@/lib/queries/category-queries";
#
# const categorySchema = z.object({
#   name: z.string().min(2, "Name is required"),
#   parent: z.string(),
#   image: z.string(),
#   is_feature: z.boolean(),
#   is_active: z.boolean(),
#   display_order: z.number().int().min(0),
# });
#
# type CategoryFormData = z.infer<typeof categorySchema>;
#
# interface Props {
#   mode?: "create" | "edit";
#   categoryId?: string;
#   initialData?: Partial<CategoryFormData>;
#   onSubmitData?: (data: CategoryFormData) => Promise<unknown>;
# }
#
# export default function CategoryForm({
#   mode = "create",
#   initialData,
#   onSubmitData,
# }: Props) {
#   const router = useRouter();
#
#   const { data: categories = [] } = useCategories();
#   const createCategory = useCreateCategory();
#
#   const {
#     register,
#     handleSubmit,
#     formState: { errors },
#   } = useForm<CategoryFormData>({
#     resolver: zodResolver(categorySchema),
#     defaultValues: {
#       name: initialData?.name ?? "",
#       parent: initialData?.parent ?? "",
#       image: initialData?.image ?? "",
#       is_feature: initialData?.is_feature ?? false,
#       is_active: initialData?.is_active ?? true,
#       display_order: initialData?.display_order ?? 0,
#     },
#   });
#
#   const onSubmit = async (data: CategoryFormData) => {
#     const payload = {
#       ...data,
#       parent: data.parent || null,
#     };
#
#     try {
#       if (mode === "create") {
#         await createCategory.mutateAsync(payload);
#       } else if (onSubmitData) {
#         await onSubmitData(payload);
#       }
#
#       router.push("/dashboard/categories");
#       router.refresh();
#     } catch (error) {
#       console.error("Category operation failed:", error);
#     }
#   };
#
#   return (
#     <form
#       onSubmit={handleSubmit(onSubmit)}
#       className="space-y-5 max-w-2xl"
#     >
#       <div>
#         <label>Category Name</label>
#         <input
#           {...register("name")}
#           placeholder="Artificial Intelligence"
#           className="w-full border rounded-lg p-3"
#         />
#         {errors.name && (
#           <p className="text-red-500 text-sm">
#             {errors.name.message}
#           </p>
#         )}
#       </div>
#
#       <div>
#         <label>Parent Category</label>
#         <select
#           {...register("parent")}
#           className="w-full border rounded-lg p-3"
#         >
#           <option value="">Main Category</option>
#
#           {categories.map((category) => (
#             <option key={category.id} value={category.id}>
#               {category.name}
#             </option>
#           ))}
#         </select>
#       </div>
#
#       <div>
#         <label>Image URL</label>
#         <input
#           {...register("image")}
#           placeholder="https://example.com/image.png"
#           className="w-full border rounded-lg p-3"
#         />
#       </div>
#
#       <div>
#         <label>Display Order</label>
#         <input
#           type="number"
#           {...register("display_order", {
#             valueAsNumber: true,
#           })}
#           className="w-full border rounded-lg p-3"
#         />
#       </div>
#
#       <label className="flex gap-2">
#         <input type="checkbox" {...register("is_feature")} />
#         Featured Category
#       </label>
#
#       <label className="flex gap-2">
#         <input type="checkbox" {...register("is_active")} />
#         Active
#       </label>
#
#       <button
#         type="submit"
#         disabled={createCategory.isPending}
#         className="bg-black text-white px-6 py-3 rounded-lg"
#       >
#         {createCategory.isPending
#           ? "Saving..."
#           : mode === "create"
#             ? "Create Category"
#             : "Update Category"}
#       </button>
#     </form>
#   );
# }
#
# ```
#
# Create the page:
#
# File: `src/app/(dashboard)/dashboard/categories/create/page.tsx`
#
# ```
# import CategoryForm from "@/components/categories/category-form";
#
# export default function CreateCategoryPage() {
#   return (
#     <main className="p-6">
#       <h1 className="text-2xl font-bold mb-6">
#         Create Category
#       </h1>
#
#       <CategoryForm />
#     </main>
#   );
# }
# ```
#
# Your frontend now supports:
#
# POST implemented
#
# ```
# POST /api/v1/{admin_uuid}/admin/categories/
# ```
#
# ## **12. Implement GET single category and UPDATE**
#
# Create the edit page.
#
# File: `src/app/(dashboard)/dashboard/categories/[id]/edit/page.tsx`
#
# ```
# "use client";
#
# import { use } from "react";
#
# import CategoryForm from "@/components/categories/category-form";
#
# import {
#   useCategory,
#   useUpdateCategory,
# } from "@/lib/queries/category-queries";
#
# export default function EditCategoryPage({
#   params,
# }: {
#   params: Promise<{ id: string }>;
# }) {
#   const { id } = use(params);
#
#   const { data: category, isLoading, isError } =
#     useCategory(id);
#
#   const updateCategory = useUpdateCategory();
#
#   if (isLoading) return <p>Loading category...</p>;
#
#   if (isError || !category) {
#     return <p>Category not found.</p>;
#   }
#
#   return (
#     <main className="p-6">
#       <h1 className="text-2xl font-bold mb-6">
#         Edit {category.name}
#       </h1>
#
#       <CategoryForm
#         mode="edit"
#         initialData={{
#           name: category.name,
#           parent: category.parent ?? "",
#           image: category.image,
#           is_feature: category.is_feature,
#           is_active: category.is_active,
#           display_order: category.display_order,
#         }}
#         onSubmitData={(data) =>
#           updateCategory.mutateAsync({
#             id,
#             data: {
#               ...data,
#               parent: data.parent || null,
#             },
#           })
#         }
#       />
#     </main>
#   );
# }
# ```
#
# Now the workflow is:
#
# 1. User clicks Edit.
# 2. Next.js navigates to the edit page.
# 3. `useCategory(id)` calls GET.
# 4. Django returns the category.
# 5. React Hook Form displays existing data.
# 6. User changes information.
# 7. `useUpdateCategory()` sends PUT.
# 8. TanStack Query invalidates the cache.
# 9. User returns to the category listing.
#
# GET + PUT implemented
#
# ## **13. Understand the complete API request and response**
#
# Here are the actual JSON structures your frontend should send.
#
# **A. Create a main category — POST**
#
# ```
# POST /categories/
# ```
#
# Request:
#
# ```
# {
#   "name": "Artificial Intelligence",
#   "parent": null,
#   "image": "https://example.com/ai.png",
#   "is_feature": true,
#   "is_active": true,
#   "display_order": 1
# }
# ```
#
# Expected response: HTTP `201 Created`.
#
# ```
# {
#   "id": "8b8d1d1f-2d32-4c91-8f5a-7f31d2a1a123",
#   "name": "Artificial Intelligence",
#   "slug": "artificial-intelligence",
#   "parent": null,
#   "image": "https://example.com/ai.png",
#   "is_feature": true,
#   "is_active": true,
#   "display_order": 1,
#   "created_at": "2026-12-13T10:00:00Z",
#   "updated_at": "2026-12-13T10:00:00Z"
# }
# ```
#
# **B. Create a subcategory — POST**
#
# ```
# {
#   "name": "Machine Learning",
#   "parent": "8b8d1d1f-2d32-4c91-8f5a-7f31d2a1a123",
#   "image": "",
#   "is_feature": false,
#   "is_active": true,
#   "display_order": 1
# }
# ```
#
# **C. Get all categories — GET**
#
# ```
# GET /categories/
# ```
#
# **D. Update category — PUT**
#
# ```
# PUT /categories/{id}/
# ```
#
# Send all editable fields:
#
# ```
# {
#   "name": "Generative AI",
#   "parent": "8b8d1d1f-2d32-4c91-8f5a-7f31d2a1a123",
#   "image": "",
#   "is_feature": true,
#   "is_active": true,
#   "display_order": 2
# }
# ```
#
# **E. Update only status — PATCH**
#
# ```
# PATCH /categories/{id}/
# ```
#
# Request:
#
# ```
# {
#   "is_active": false
# }
# ```
#
# **F. Deactivate — DELETE**
#
# ```
# DELETE /categories/{id}/
# ```
#
# Expected response:
#
# ```
# 204 No Content
# ```
#
# **G. Activate — POST**
#
# ```
# POST /categories/{id}/activate/
# ```
#
# Expected response: HTTP `200 OK`, containing the updated category.
#
# ## **14. Important Django improvements before production**
#
# Your architecture is good, but I recommend addressing these details.
#
# ### **A. Fix UUID permission comparison**
#
# Your URL converter:
#
# ```
# <uuid:admin_uuid>
# ```
#
# passes a Python UUID object, whereas `settings.ADMIN_API_UUID` may be a string.
#
# Your current comparison could fail even when the UUID values are identical.
#
# Change:
#
# ```
# if admin_uuid != expected_uuid:
# ```
#
# To:
#
# ```
# if str(admin_uuid) != str(expected_uuid):    raise NotFound()
# ```
#
# ### **B. Fix slug updates**
#
# Your serializer makes `slug` read-only:
#
# ```
# read_only_fields = [    "id",    "slug",    "created_at",    "updated_at",]
# ```
#
# Your model generates a slug only when it is empty.
#
# Consequently, changing a category name does not automatically update its existing slug.
#
# You have two possible approaches:
#
# - Keep slugs permanent after creation. This is useful when URLs must remain stable.
# - Regenerate slugs whenever the name changes. This requires handling existing slug conflicts and URL redirects if slugs are publicly used.
#
# I recommend keeping slugs stable unless your product requires them to change.
#
# ### **C. Separate admin and public category APIs**
#
# Your current queryset:
#
# ```
# return Category.objects.select_related(    "parent").all()
# ```
#
# returns active and inactive categories.
#
# That is appropriate for the admin dashboard.
#
# However, your public website should generally display only active categories.
#
# Create a separate public endpoint that filters:
#
# ```
# Category.objects.filter(    is_active=True,    parent__is_active=True)
# ```
#
# For a complete public category tree, also ensure inactive descendants are excluded recursively or through your hierarchy-building logic.
#
# ### **D. Protect authentication correctly**
#
# You currently use:
#
# ```
# permission_classes = [    IsAdminUser,    AdminAPIUUIDPermission,]
# ```
#
# This is a good additional permission layer, but remember:
#
# - The user must be authenticated.
# - The Django user must have `is_staff=True`.
# - The admin UUID is not a substitute for authentication.
# - Use HTTPS in production.
# - Configure CSRF protection correctly if you use cookie-based authentication.
#
# For Axios cookie-based authentication, configure your CSRF handling according to your Django setup. For example:
#
# ```
# export const api = axios.create({
#   baseURL: `${API_URL}/${ADMIN_UUID}/admin/`,
#   withCredentials: true,
#   withXSRFToken: true,
#   xsrfCookieName: "csrftoken",
#   xsrfHeaderName: "X-CSRFToken",
#   headers: {
#     "Content-Type": "application/json",
#   },
# });
# ```
#
# This assumes your backend issues a `csrftoken` cookie and accepts `X-CSRFToken`.
#
# ## **15. Final frontend workflow**
#
# ## **Category Admin Dashboard**
#
# # **GET**
#
# Read
#
# # **POST**
#
# Create
#
# # **PUT**
#
# Update
#
# **Supported operations**
#
# GET all categories&#x20;
#
# Implemented
#
#
#
# GET category details&#x20;
#
# Implemented
#
#
#
# POST create category&#x20;
#
# Implemented
#
#
#
# PUT update category&#x20;
#
# Implemented
#
#
#
# PATCH partial update&#x20;
#
# Implemented
#
#
#
# DELETE deactivate&#x20;
#
# Implemented
#
#
#
# POST activate&#x20;
#
# Implemented
#
#
#
# ## **16. How to test your integration**
#
# Follow this order rather than implementing everything and testing at the end.
#
# | Step | Test                   | Expected result           |
# | ---- | ---------------------- | ------------------------- |
# | 1    | Start Django           | Server starts             |
# | 2    | Open GET categories    | Categories returned       |
# | 3    | Open Next.js dashboard | Table displays categories |
# | 4    | Create main category   | Category saved            |
# | 5    | Create subcategory     | Parent UUID saved         |
# | 6    | Edit category          | Updated data displayed    |
# | 7    | PATCH status           | Status changes            |
# | 8    | DELETE category        | Category becomes inactive |
# | 9    | Activate category      | Category becomes active   |
#
# Run your Django backend:
#
# ```
# python manage.py runserver
# ```
#
# Run your Next.js frontend:
#
# ```
# npm run dev
# ```
#
# Open:
#
# ```
# http://localhost:3000/dashboard/categories
# ```
#
# ## **17. My recommendations for the next development stage**
#
# For a production-quality category management system, I would add these features:
#
# 1. **Hierarchical category tree:** Display main categories and nested subcategories.
# 2. **Search:** Search categories by name and slug.
# 3. **Filtering:** Active, inactive, featured, and non-featured.
# 4. **Pagination:** Handle large category datasets.
# 5. **Image upload:** Integrate Cloudinary instead of manually entering image URLs.
# 6. **Confirmation dialogs:** Confirm before deactivating a category.
# 7. **Toast notifications:** Display successful and failed operations.
# 8. **Category analytics:** Total categories, active categories, inactive categories, and featured categories.
#
# One particularly important improvement is the category hierarchy. Your Django model already supports:
#
# ```
# Category
#    └── Subcategory
#           └── Nested Subcategory
#                  └── More Subcategories
# ```
#
# Your frontend should eventually represent this as a recursive category tree rather than just a flat table.
#
# **My architectural recommendation:** Keep Django responsible for business logic, validation, permissions, and database operations. Keep Next.js responsible for presentation, user interaction, and server-state management.
#
# This separation will make your application easier to maintain as it grows.
#
# I can next help you implement the complete **Category Management UI with a recursive category tree, search, filters, pagination, dialogs, and professional dashboard styling**, using your existing Next.js architecture.
# #
# #
# #
# #
# #
# #
# #
# #
# #
