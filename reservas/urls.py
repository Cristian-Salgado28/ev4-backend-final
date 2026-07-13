from django.urls import path
from . import views

urlpatterns = [
    path('mesas/', views.mesa_list),
    path('mesas/<int:pk>/', views.mesa_detail),
    
    path('reservas/', views. reserva_list),
    path('reservas/<int:pk>/', views.reserva_detail),
    path('comprobante/', views.subirComprobante, name='subir-comprobante'),
]