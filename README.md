# VIAGGIO
proyecto final - react
brenda fernandez

## Documentación de diseño

### Diseno de pantallas
- Inicio: contiene el buscador de destinos, los viajes creados y los lugares disponibles a explorar
- Explorar: permite buscar destinos y consultar los principales lugares turisticos obtenidos mediante Geoapify.
- Mis viajes: muestra los viajes creados y permite editarlos, eliminarlos o consultar su itinerario
- Itinerario: organiza las actividades por dia, permitiendo filtrarlas, editarlas, eliminarlas y marcarlas como visitadas
- Formulario de viaje: permite registrar y modificar los datos de un viaje.
- Formulario de actividad: permite agregar un lugar a un viaje, seleccionando fecha, hora y notas

### Paleta de colores
|      Color         |   Codigo  |              Uso             |
|--------------------|-----------|------------------------------|
| Beige claro        | #EEEBE7 | Fondo principal              |
| Blanco calido      | #FFFCF7 | Tarjetas y formularios       |
| Verde oliva claro  | #ABA684 | Barra de navegacion y footer |
| Verde oliva oscuro | #45473C | Titulos                      |
| Verde oliva        | #6B6850 | Botones y enlaces            |
| Beige verdoso      | #E8E5D6 | Etiquetas y categorias       |
| Verde grisaceo     | #78745A | Textos secundarios           |

### Componentes
- Navbar
    - Inicio
        - Hero
        - MisViajes
            - TarjetaViaje
        - Explorar
            - TarjetaLugar
    - Pagina Explorar
        - Hero
        - Explorar
            - TarjetaLugar
    - Pagina MisViajes
        - MisViajes
            - TarjetaViaje
    - Itinerario
    - FormularioViaje
    - FormularioActividad
- Footer

## Descripcion
VIAGGIO permite organizar viajes y crear itinerarios personalizados

El usuario puede buscar destinos, explorar lugares turisticos y agregar actividades a sus viajes indicando la fecha, hora de visita y notas 

## Funcionalidades
- Crear, editar y eliminar viajes
- Buscar destinos mediante la API de Geoapify
- Explorar museos, parques y sitios turisticos
- Consultar informacion y ubicacion de los lugares en Google Maps
- Agregar, editar y eliminar actividades del itinerario
- Organizar las actividades por dia y hora
- Marcar actividades como visitadas o pendientes
- Filtrar actividades por su estado
- Guardar los viajes y actividades en localStorage
- Diseño adaptable a diferentes tamaños de pantalla

## Tecnologias utilizadas
- React
- Vite
- JavaScript
- React Router
- Context API
- CSS Modules
- Geoapify API
- Vitest
- React Testing Library

## Instalacion
Tener Node.js y npm instalados
- Descargar el proyecto y abrirlo en Visual Studio Code
- Abrir una terminal en la carpeta donde se encuentra package.json
- Instalar las dependencias

```bash
npm install
```

## Configuracion de la API
La aplicacion utiliza Geoapify para obtener las coordenadas de los destinos y consultar los lugares turisticos cercanos

- Obtener una clave en https://www.geoapify.com/
- Crear un archivo .env en la raiz del proyecto tomando como referencia el archivo .env.example
- Agregar la clave correspondiente

```env
VITE_GEOAPIFY_KEY=tu_clave_de_geoapify
```

## Ejecucion del proyecto
Ejecutar el siguiente comando en la terminal

```bash
npm run dev
```

Por ultimo abrir en el navegador la direccion que aparece en la terminal

## Uso de la aplicacion
- Seleccionar el boton "Crear viaje"
- Ingresar el nombre, destino y fechas del viaje
- Buscar el destino desde la pagina de inicio o desde Explorar
- Seleccionar el boton "+" del lugar que se desea visitar
- Elegir el viaje, la fecha, la hora y agregar notas si se desea
- Acceder a Mis viajes y seleccionar un viaje para consultar su itinerario
- Administrar las actividades y marcarlas como visitadas

Los datos se almacenan en localStorage, por lo que se conservan al recargar la pagina o volver a abrir la pagina

## Pruebas
Las pruebas automatizadas se realizaron con Vitest y React Testing Library
Para ejecutarlas, hay que usar el siguiente comando:

```bash
npm test
```

Las pruebas comprueban que:
- Se muestre el formulario para crear un viaje
- Se pueda crear un viaje correctamente
- Se cierre el formulario al cancelar
