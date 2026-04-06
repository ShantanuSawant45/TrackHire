from django.urls import path
from .views import SignupView, LoginView, HomeView

urlpatterns = [
    path('signup/', SignupView.as_view(), name='signup'),
    path('login/', LoginView.as_view(), name='login'),
    path('home/',HomeView.as_view(), name='home'),
]
#SignupView.as_view()  this converts a class to a view function that can be called when a request is made to the URL.