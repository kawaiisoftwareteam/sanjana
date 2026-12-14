from rest_framework import serializers

from .models import CandidateCV, EmployerInquiry, Job, SSWRegistration


class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = '__all__'


class CandidateCVSerializer(serializers.ModelSerializer):
    class Meta:
        model = CandidateCV
        fields = '__all__'


class SSWRegistrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = SSWRegistration
        fields = '__all__'


class EmployerInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = EmployerInquiry
        fields = '__all__'
        read_only_fields = ('created_at',)
