from django.db import models

class Student_data(models.Model):
    Student_id = models.AutoField(primary_key=True)
    Student_name = models.CharField(max_length=100)
    City = models.CharField(max_length=100)
    Address = models.TextField()
    Birthdate = models.DateField()
    IsActive = models.BooleanField(default=False)

    def __str__(self):
        return self.Student_name
