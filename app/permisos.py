
from django.contrib.auth.models import Group, Permission


def crear_grupo_usuario():

    grupo, creado = Group.objects.get_or_create(name='Usuario')

    permisos = [
        'add_categoria',
        'change_categoria',
        'delete_categoria',
        'view_categoria',

        'add_proyecto',
        'change_proyecto',
        'delete_proyecto',
        'view_proyecto',

        'add_tarea',
        'change_tarea',
        'delete_tarea',
        'view_tarea',

        # Subtareas
        'add_subtarea',
        'change_subtarea',
        'delete_subtarea',
        'view_subtarea',
    ]

    for permiso in permisos:

        permiso_obj = Permission.objects.get(
            codename=permiso,
            content_type__app_label='app'
        )

        grupo.permissions.add(permiso_obj)

    return grupo
