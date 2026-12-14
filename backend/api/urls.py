from rest_framework.routers import DefaultRouter
from django.urls import path

from .views import CandidateCVViewSet, EmployerInquiryViewSet, JobViewSet, LoginView, MetaCapiView, SSWRegistrationViewSet, TranslateBatchView

router = DefaultRouter()
router.register('jobs', JobViewSet)
router.register('cvs', CandidateCVViewSet)
router.register('registrations', SSWRegistrationViewSet)
router.register('employer-inquiries', EmployerInquiryViewSet)

urlpatterns = [
    path('auth/login/', LoginView.as_view()),
    path('translate/', TranslateBatchView.as_view()),
    path('meta/capi/', MetaCapiView.as_view()),
] + router.urls
