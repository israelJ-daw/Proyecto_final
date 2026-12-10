from django import forms
from .models import *
from django.contrib.auth.forms import UserCreationForm
from django.core.exceptions import ValidationError
from django.utils import timezone


class RegistroForm(UserCreationForm):  
    ROLES = (
        (Usuario.USUARIO, 'usuario'),

    )
    
    rol = forms.ChoiceField(choices=ROLES)

    class Meta:
        model = Usuario  
        fields = ('username', 'email', 'password1', 'password2', 'rol')  


class TareaForms(forms.ModelForm):

    class Meta:
        model = Tarea
        fields = ['titulo', 'descripcion', 'estado', 'prioridad', 'fecha_vencimiento']
        widgets = {
            'fecha_vencimiento': forms.DateInput(attrs={'type': 'date'}),
        }

    def clean_fecha_vencimiento(self):
        fecha = self.cleaned_data.get('fecha_vencimiento')

        if fecha and fecha < timezone.localdate():
            raise ValidationError("La fecha de vencimiento no puede ser anterior a hoy.")

        return fecha
        


class ProyectoForm(forms.ModelForm):

    class Meta:
        model = Proyecto
        fields = ['nombre', 'descripcion', 'fecha_fin']
        widgets = {
            'fecha_fin': forms.DateInput(attrs={'type': 'date'})
        }

    def clean_fecha_fin(self):
        fecha = self.cleaned_data.get('fecha_fin')

        if fecha and fecha < timezone.localdate():
            raise ValidationError("La fecha de finalización no puede ser anterior a hoy.")

        return fecha

class AsignarProyectoForm(forms.ModelForm):
    class Meta:
        model = Tarea
        fields = ['proyecto']

    def __init__(self, *args, **kwargs):
        user = kwargs.pop('user', None)
        super().__init__(*args, **kwargs)
        if user:
            # Mostrar solo proyectos del usuario actual
            self.fields['proyecto'].queryset = Proyecto.objects.filter(usuario=user)
            self.fields['proyecto'].empty_label = "Selecciona un proyecto"

class SubtareaForm(forms.ModelForm):

    class Meta:
        model = Subtarea
        fields = ['titulo', 'descripcion', 'fecha_vencimiento', 'completada']
        widgets = {
            'titulo': forms.TextInput(attrs={'class': 'form-control'}),
            'descripcion': forms.Textarea(attrs={'class': 'form-control', 'rows': 3}),
            'fecha_vencimiento': forms.DateInput(attrs={
                'type': 'date',
                'class': 'form-control'
            }),
            'completada': forms.CheckboxInput(attrs={'class': 'form-check-input'}),
        }

    def clean_fecha_vencimiento(self):
        fecha = self.cleaned_data.get('fecha_vencimiento')

        if fecha and fecha < timezone.localdate():
            raise ValidationError("La fecha de vencimiento no puede ser anterior a hoy.")

        return fecha


class CategoriaForm(forms.ModelForm):

    class Meta:
        model = Categoria
        fields = ["nombre", "descripcion"]

        widgets = {
            "nombre": forms.TextInput(attrs={
                "class": "form-control",
                "placeholder": "Ej: Frontend, Trabajo, Universidad..."
            }),

            "descripcion": forms.Textarea(attrs={
                "class": "form-control",
                "rows": 4,
                "placeholder": "Añade una breve descripción de la categoría (opcional)..."
            }),
        }