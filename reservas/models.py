from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

class Mesa(models.Model):
    numero = models.IntegerField(unique=True)
    capacidad = models.IntegerField()
    disponible = models.BooleanField(default=True)

    class Meta:
        verbose_name = 'Mesa'
        verbose_name_plural = 'Mesas'
        ordering = ['numero']

    def __str__(self):
        return "Mesa " + str(self.numero)


class Reserva(models.Model):
    ESTADOS = [
        ('RESERVADO', 'Reservado'),
        ('COMPLETADA', 'Completada'),
        ('ANULADA', 'Anulada'),
        ('NO_ASISTEN', 'No Asisten'),
    ]

    nombreCliente = models.CharField(max_length=200)
    telefono = models.CharField(max_length=15)
    fechaReserva = models.DateField()
    horaReserva = models.TimeField()
    cantidadPersonas = models.IntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(15)]
    )
    estado = models.CharField(max_length=20, choices=ESTADOS, default='RESERVADO')
    mesa = models.ForeignKey(Mesa, on_delete=models.PROTECT)
    observacion = models.TextField(blank=True, null=True)

    class Meta:
        verbose_name = 'Reserva'
        verbose_name_plural = 'Reservas'
        ordering = ['fechaReserva', 'horaReserva']

    def __str__(self):
        return self.nombreCliente + " - " + str(self.fechaReserva)
