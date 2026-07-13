from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Mesa, Reserva
from .serializers import MesaSerializer, ReservaSerializer
from .azure_logger import logEvento
from .azure_storage import subirArchivo

@api_view(['GET', 'POST'])
def mesa_list(request):
    if request.method == 'GET': 
        mesas = Mesa.objects.all()
        serializer = MesaSerializer(mesas, many=True)
        return Response(serializer.data)
    
    if request.method == 'POST':
        serializer = MesaSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def mesa_detail(request, pk):
    try:
        mesa = Mesa.objects.get(pk=pk)
    except Mesa.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = MesaSerializer(mesa)
        return Response(serializer.data)
    
    if request.method == 'PUT':
        serializer = MesaSerializer(mesa, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    if request.method == 'DELETE':
        mesa.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

@api_view(['GET', 'POST'])
def reserva_list(request):
    if request.method == 'GET':
        reservas = Reserva.objects.all()
        serializer = ReservaSerializer(reservas, many=True)
        return Response(serializer.data)
    
    if request.method == 'POST': 
        serializer = ReservaSerializer(data=request.data)
        if serializer.is_valid():
            reserva = serializer.save()
            
            logEvento(
                accion="CREADA", 
                cliente=f"Reserva ID: {reserva.id}", 
                detalle="El cliente generó una nueva reserva."
            )
            
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def reserva_detail(request, pk):
    try:
        reserva = Reserva.objects.get(pk=pk)
    except Reserva.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET': 
        serializer = ReservaSerializer(reserva)
        return Response(serializer.data)
    
    if request.method == 'PUT':
        serializer = ReservaSerializer(reserva, data=request.data)
        if serializer.is_valid():
            reserva_actualizada = serializer.save()
            
            logEvento(
                accion="MODIFICADA", 
                cliente=f"Reserva ID: {reserva_actualizada.id}", 
                detalle="Los datos de la reserva fueron actualizados."
            )
            
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    if request.method == 'DELETE':
        reserva_id = reserva.id 
        reserva.delete()
        
        logEvento(
            accion="CANCELADA", 
            cliente=f"Reserva ID: {reserva_id}", 
            detalle="La reserva fue eliminada del sistema."
        )
        
        return Response(status=status.HTTP_204_NO_CONTENT)

@api_view(['POST'])
def subirComprobante(request):
    archivo = request.FILES.get('archivo')
    if not archivo:
        return Response({"error": "No se envió ningún archivo."}, status=status.HTTP_400_BAD_REQUEST)
        
    extension = archivo.name.split('.')[-1]
    
    url = subirArchivo(archivo, extension=extension)
    
    return Response({"mensaje": "Archivo guardado con éxito", "url": url}, status=status.HTTP_201_CREATED)