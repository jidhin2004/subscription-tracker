from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    RegisterView, SubscriptionViewSet, DashboardView, 
    AIInsightsView, AICategoryView
)
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

router = DefaultRouter()
router.register(r'subscriptions', SubscriptionViewSet, basename='subscription')

urlpatterns = [
    path('', include(router.urls)),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('dashboard/', DashboardView.as_view(), name='dashboard'),
    path('ai-insights/', AIInsightsView.as_view(), name='ai-insights'),
    path('ai-category/', AICategoryView.as_view(), name='ai-category'),
]
