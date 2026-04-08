from rest_framework import serializers
from .models import Job

class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = ['id', 'company', 'title', 'status', 'date_applied', 'notes']
        read_only_fields = ['id', 'date_applied']

    def create(self, validated_data):
        user = self.context['request'].user
        return Job.objects.create(user=user, **validated_data)
        
        # THERE IS A CUSTOM CREATE METHOD IN MODELSERIALIZER CLASS SO 
        # IF APNE KO DATA STORE KARTE WAKT AGAR KOE EXTRA LOGIC NHI LAGANA 
        # TO APNE KO CREATE METHOD NHI BANANI PAREGI BUT AGAR APNE KO DATA STORE KARTE WAKT KOE EXTRA LOGIC LAGANA HAI TO APNE KO CREATE METHOD BANANI PAREGI