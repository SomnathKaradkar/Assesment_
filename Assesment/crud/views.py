from django.shortcuts import render
from rest_framework.views import APIView
from .serializers import AddDataSerializer
from rest_framework.response import Response
from rest_framework import status
from .models import Student_data
from django.shortcuts import get_object_or_404
# Create your views here.
class student_data(APIView):
    def post(self,request):
        data=request.data
        print(data)
        user=AddDataSerializer(data=data)
        if user.is_valid():
            user.save()
            return Response({"message:data addeD sucess"},status=status.HTTP_201_CREATED)

        return Response(user.errors,status=status.HTTP_400_BAD_REQUEST)
    
    def get(self,request):
        obj=Student_data.objects.all()
        seri=AddDataSerializer(obj,many=True)
        return Response(seri.data)
    def put(self,request,id):
        obj=get_object_or_404(Student_data,pk=id)
        seri=AddDataSerializer(obj,data=request.data,partial=True)

        if seri.is_valid():
            seri.save()
            return Response({"message": "Data updated successfully"}, status=status.HTTP_200_OK)

        return Response(seri.errors, status=status.HTTP_400_BAD_REQUEST)
    def delete(self,request,id):
        obj=get_object_or_404(Student_data,pk=id)
        obj.delete()
        return Response({"message": "Data deleted successfully"}, status=status.HTTP_200_OK)


