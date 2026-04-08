from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class Job(models.Model):
    
    STATUS_CHOICES = [
        ('applied', 'Applied'),
        ('interviewing', 'Interviewing'),   
        ('offer', 'Offer'),
        ('rejected', 'Rejected'),
    ]  
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='jobs')  # ← this was missing
    company = models.CharField(max_length=255)
    title = models.CharField(max_length=255)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='applied')
    date_applied = models.DateField(auto_now_add=True)
    notes = models.TextField(blank=True)
    
    def __str__(self):
        return f"{self.title} at {self.company}"