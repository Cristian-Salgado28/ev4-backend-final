from django.contrib import admin

from .models import Mesa, Reserva
# Register your models here.


@admin.register(Mesa)
class MesaAdmin(admin.ModelAdmin):
    list_display = ('numero', 'capacidad', 'disponible')
    list_editable = ('disponible',)
    fields = ('numero', 'capacidad', 'disponible')

@admin.register(Reserva)
class ReservaAdmin(admin. ModelAdmin):
    list_display = ('id', 'nombreCliente', 'telefono', 'fechaReserva', 'horaReserva', 'cantidadPersonas', 'mesa', 'estado')
    list_filter = ('estado', 'fechaReserva')
    search_fields = ('nombreCliente', 'telefono')
    ordering = ('-fechaReserva', '-horaReserva')

admin.site.site_header = 'Administración de Reservas'
admin.site.site_title = 'Sistema de Reservas'