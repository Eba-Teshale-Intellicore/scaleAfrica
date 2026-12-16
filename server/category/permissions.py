import secrets

from django.conf import settings
from rest_framework.exceptions import NotFound
from rest_framework.permissions import BasePermission


class AdminAPIUUIDPermission(BasePermission):

    def has_permission(self, request, view):
        admin_uuid = view.kwargs.get("admin_uuid")
        expected_uuid = settings.ADMIN_API_UUID
        if not admin_uuid or not expected_uuid:
            raise NotFound()
        if not secrets.compare_digest(
            str(admin_uuid),
            str(expected_uuid)
        ):
            raise NotFound()
        return True
