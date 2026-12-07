from rest_framework.routers import DefaultRouter
from django.urls import path

from .views import CandidateCVViewSet, JobViewSet, LoginView, SSWRegistrationViewSet

router = DefaultRouter()
router.register('jobs', JobViewSet)
router.register('cvs', CandidateCVViewSet)
router.register('registrations', SSWRegistrationViewSet)

urlpatterns = [path('auth/login/', LoginView.as_view())] + router.urls
