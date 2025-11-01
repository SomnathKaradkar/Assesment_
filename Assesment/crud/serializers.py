from rest_framework.serializers import ModelSerializer
from .models import Student_data

class AddDataSerializer(ModelSerializer):
    class Meta:
        model = Student_data              
        fields = "__all__"   
           
    def create(self, validated_data):
        instance = Student_data.objects.create(**validated_data)
        return instance 