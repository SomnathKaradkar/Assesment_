# Assesment/urls.py

from django.contrib import admin
from django.urls import path
from crud.views import * 

urlpatterns = [
    path("admin/", admin.site.urls),
    
    
    path("api/students/", student_data.as_view(), name="student-list"), 
    path("api/students/<int:id>/", student_data.as_view(), name="student-detail")
]