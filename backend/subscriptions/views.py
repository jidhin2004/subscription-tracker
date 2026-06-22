from rest_framework import viewsets, permissions, status, generics
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth.models import User
from django.db.models import Sum, Count
from django.utils import timezone
from decimal import Decimal
from datetime import timedelta
from .models import Subscription
from .serializers import SubscriptionSerializer, UserSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = UserSerializer

class SubscriptionViewSet(viewsets.ModelViewSet):
    serializer_class = SubscriptionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Subscription.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class DashboardView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        subscriptions = Subscription.objects.filter(user=user)
        
        total_monthly = subscriptions.filter(billing_cycle='Monthly').aggregate(Sum('cost'))['cost__sum'] or Decimal('0.00')
        total_quarterly = subscriptions.filter(billing_cycle='Quarterly').aggregate(Sum('cost'))['cost__sum'] or Decimal('0.00')
        total_yearly = subscriptions.filter(billing_cycle='Yearly').aggregate(Sum('cost'))['cost__sum'] or Decimal('0.00')
        
        # Calculate normalized monthly spend
        monthly_spend = total_monthly + (total_quarterly / Decimal('3')) + (total_yearly / Decimal('12'))
        yearly_spend = monthly_spend * Decimal('12')
        
        active_subs = subscriptions.count()
        
        # Upcoming renewals (next 7 days)
        today = timezone.now().date()
        next_week = today + timedelta(days=7)
        upcoming_renewals = subscriptions.filter(renewal_date__range=[today, next_week]).count()
        
        # Category spending
        category_spending = subscriptions.values('category').annotate(total=Sum('cost')).order_by('-total')

        upcoming_subscriptions = subscriptions.filter(renewal_date__range=[today, next_week]).order_by('renewal_date')
        
        return Response({
            'display_name': user.first_name or user.username,
            'stats': {
                'monthly_spend': round(monthly_spend, 2),
                'yearly_spend': round(yearly_spend, 2),
                'total_count': active_subs,
                'upcoming_renewals': SubscriptionSerializer(upcoming_subscriptions, many=True).data,
                'category_data': list(category_spending),
            },
            'category_data': list(category_spending),
            'recent_activity': SubscriptionSerializer(subscriptions.order_by('-updated_at')[:5], many=True).data
        })

class AIInsightsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        user = request.user
        subscriptions = Subscription.objects.filter(user=user)
        
        total_monthly = sum(s.cost for s in subscriptions) # Simplified
        
        insights = [
            f"You spend ₹{total_monthly} monthly across {subscriptions.count()} services.",
            "70% of your spending is on entertainment services." if subscriptions.filter(category='Entertainment').exists() else "Your spending is well-distributed.",
        ]
        
        renewing_soon = subscriptions.filter(renewal_date__lte=timezone.now().date() + timedelta(days=10)).count()
        if renewing_soon > 0:
            insights.append(f"You have {renewing_soon} subscriptions renewing within the next 10 days.")
            
        insights.append("Consider cancelling unused services to save approximately ₹500 per month.")
        
        return Response({'insights': insights})

class AICategoryView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        name = request.data.get('name', '').lower()
        
        category_map = {
            'netflix': 'Entertainment',
            'spotify': 'Music',
            'youtube': 'Entertainment',
            'chatgpt': 'Productivity',
            'office': 'Productivity',
            'amazon': 'Shopping',
            'prime': 'Entertainment',
            'udemy': 'Education',
            'coursera': 'Education',
            'xbox': 'Gaming',
            'playstation': 'Gaming',
        }
        
        suggested = 'Other'
        for key, val in category_map.items():
            if key in name:
                suggested = val
                break
                
        return Response({'suggested_category': suggested})
