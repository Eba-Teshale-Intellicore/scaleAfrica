from django.shortcuts import get_object_or_404

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny

from ..models.category import Category
from ..serializers.public import CategoryPublicSerializer



class CategoryPublicListAPIView(APIView):

    permission_classes = [AllowAny]

    def get(self, request):
        categories = (Category.objects.filter(is_active=True).select_related("parent"))
        serializer = CategoryPublicSerializer(categories, many=True)
        return Response(serializer.data)

class CategoryPublicDetailAPIView(APIView):

    permission_classes = [AllowAny]

    def get(self, request, pk):
        category = get_object_or_404(Category.objects.select_related("parent"), pk=pk, is_active=True)
        serializer = CategoryPublicSerializer(category)
        return Response(serializer.data)
