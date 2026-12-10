# Despliegue del proyecto con Docker

## 1. Creación del Dockerfile

El archivo Dockerfile se creó en la raíz del proyecto. Este archivo indica a Docker cómo construir la imagen de la aplicación y configurar el entorno necesario para ejecutarla.

## 2. Explicación breve del Dockerfile

FROM python:3.12-slim

Utiliza una imagen base ligera de Python 3.12.

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

Evita que se generen archivos .pyc y permite que los mensajes y registros se muestren en tiempo real.

WORKDIR /app

Define la carpeta de trabajo dentro del contenedor.

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

Copia el archivo de dependencias e instala los paquetes necesarios para ejecutar el proyecto.

La opción --no-cache-dir evita que pip guarde archivos temporales de instalación, ayudando a reducir el tamaño de la imagen.

COPY . .

Copia el resto de los archivos del proyecto al contenedor.

EXPOSE 8000

Indica que la aplicación utiliza el puerto 8000 dentro del contenedor.

CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]

Inicia el servidor de desarrollo de Django escuchando en todas las interfaces de red, utilizando el puerto 8000.

## 3. Construcción de la imagen

sudo docker build -t organiza .

Construye la imagen Docker del proyecto con el nombre organiza. El punto final indica que Docker debe utilizar el directorio actual como contexto de construcción.

## 4. Ejecución del contenedor

sudo docker run -d -p 8080:8000 --name organiza organiza

Crea y ejecuta un contenedor a partir de la imagen organiza.

- -d: ejecuta el contenedor en segundo plano.
- -p 8080:8000: conecta el puerto 8080 del ordenador con el puerto 8000 del contenedor.
- --name organiza: asigna el nombre organiza al contenedor.
- organiza: indica la imagen que se utilizará.

Una vez iniciado, se puede acceder a la aplicación desde el navegador mediante:

http://localhost:8080
