from django.db import models
from django.contrib.auth.models import User

class Subscription(models.Model):
    BILLING_CYCLE_CHOICES = [
        ('Monthly', 'Monthly'),
        ('Quarterly', 'Quarterly'),
        ('Yearly', 'Yearly'),
    ]

    CATEGORY_CHOICES = [
        ('Entertainment', 'Entertainment'),
        ('Productivity', 'Productivity'),
        ('Shopping', 'Shopping'),
        ('Education', 'Education'),
        ('Gaming', 'Gaming'),
        ('Music', 'Music'),
        ('Other', 'Other'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='subscriptions')
    name = models.CharField(max_length=255)
    cost = models.DecimalField(max_digits=10, decimal_places=2)
    billing_cycle = models.CharField(max_length=50, choices=BILLING_CYCLE_CHOICES)
    renewal_date = models.DateField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    description = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.user.username})"
