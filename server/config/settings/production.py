import os

from django.core.exceptions import ImproperlyConfigured
from .base import *


DEBUG = False

ALLOWED_HOSTS = get_env_list(
    "ALLOWED_HOSTS",
)

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://your-actual-frontend-domain.vercel.app",
]

CORS_ALLOW_CREDENTIALS = True

if not ALLOWED_HOSTS:
    raise ImproperlyConfigured(
        "ALLOWED_HOSTS must be configured in production."
    )

if "*" in ALLOWED_HOSTS:
    raise ImproperlyConfigured(
        "Wildcard ALLOWED_HOSTS is not allowed."
    )

for host in ALLOWED_HOSTS:

    if (
        "://" in host
        or "/" in host
        or host.lower() in ("localhost", "127.0.0.1")
    ):
        raise ImproperlyConfigured(
            f"Invalid production ALLOWED_HOSTS entry: {host}"
        )

EMAIL_BACKEND = (
    "django.core.mail.backends.smtp.EmailBackend"
)


if not FRONTEND_URL.startswith("https://"):
    raise ImproperlyConfigured(
        "Production FRONTEND_URL must use HTTPS."
    )

if not CORS_ALLOWED_ORIGINS:
    raise ImproperlyConfigured(
        "CORS_ALLOWED_ORIGINS must be configured."
    )


if DEBUG:
    raise ImproperlyConfigured(
        "Production settings require DEBUG=False."
    )

if not SECRET_KEY:
    raise ImproperlyConfigured(
        "Production SECRET_KEY must be configured."
    )

if not DATABASE_URL:
    raise ImproperlyConfigured(
        "Production DATABASE_URL must be configured."
    )

STORAGES = {
    "default": {
        "BACKEND": "cloudinary_storage.storage.MediaCloudinaryStorage",
    },
    "staticfiles": {
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
    },
}

# SECURITY

SECURE_SSL_REDIRECT = True

SECURE_PROXY_SSL_HEADER = (
    "HTTP_X_FORWARDED_PROTO",
    "https",
)

SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True

SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = "DENY"

SECURE_REFERRER_POLICY = "strict-origin-when-cross-origin"

SECURE_HSTS_SECONDS = 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = False




# Email
#
# if not all([
#     EMAIL_HOST,
#     EMAIL_HOST_USER,
#     EMAIL_HOST_PASSWORD,
#     DEFAULT_FROM_EMAIL,
# ]):
#     raise ImproperlyConfigured(
#         "Production email configuration is incomplete."
#     )
#
# if EMAIL_USE_TLS and EMAIL_USE_SSL:
#     raise ImproperlyConfigured(
#         "EMAIL_USE_TLS and EMAIL_USE_SSL cannot both be enabled."
#     )
