from rest_framework import serializers
from .models import Mesa, Reserva

class MesaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Mesa
        fields = '__all__'

class ReservaSerializer(serializers.ModelSerializer):
    MesaInfo = serializers.SerializerMethodField()
    
    class Meta: 
        model = Reserva
        fields = '__all__'
    
    def get_MesaInfo(self, obj):  
        return 'Mesa ' + str(obj.mesa.numero)
    
    def validate_cantidadPersonas(self, value):  
        if value < 1 or value > 15:
            raise serializers.ValidationError("La cantidad de personas debe estar entre 1 y 15.")
        return value