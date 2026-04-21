# Módulo 7 – App del Clima (Teyvat Weather SPA)
* Estudiante: César Ossa
* Repositorio: https://github.com/ZeroTwo-Dev/weather-frontend-m7.git

# 1. Descripción y Propósito (Actualizado)
En esta séptima etapa, la aplicación Teyvat Weather incorpora un sistema de gestión de usuarios y autenticación. El objetivo principal es centralizar el estado de la aplicación mediante Vuex, permitiendo que la App "reconozca" al usuario, proteja información sensible y mantenga una sesión activa durante la navegación.

# 2. Gestión de Estado Global (Vuex)
Se implementó un store centralizado para manejar la lógica de autenticación y preferencias:
**State:** Almacena el objeto usuario (nombre, email) y un flag isAuthenticated.
**Mutations:** Funciones para realizar el login (establecer usuario) y logout (limpiar el estado).
**Actions:** Lógica para procesar las credenciales y redirigir al usuario tras el éxito.

# 3. Flujo de Autenticación y Rutas
Se han configurado nuevas vistas y reglas de navegación mediante Vue Router:
**Vista de Login (/login):** Formulario con validación de credenciales (correo/contraseña) utilizando v-model.
**Rutas Protegidas:** Se implementó un Navigation Guard en rutas como /favoritos o /perfil, redirigiendo automáticamente al /login si el usuario no está autenticado.
**Interfaz Dinámica:** El Header ahora muestra el nombre del usuario activo y un botón de Cerrar Sesión que limpia el estado global y redirige a la página pública.

# 4. Tecnologías UtilizadasFramework: 
**Vue.js 3 (Composition API).**
**Estado Global: Vuex 4.**
**Enrutado: Vue Router 4 (con Guards de protección).**
**Estilos: Bootstrap 5.3 y SASS para una interfaz cohesiva.**

# 5. Instrucciones de Ejecución
Clonar el repositorio:
**git clone https**://github.com/ZeroTwo-Dev/weather-frontend-m7.git
**Instalar dependencias:** npm install
**Iniciar servidor de desarrollo:** npm run dev
**Acceder a la App:** http://localhost:5173

# 7. Control de Versiones (Git)
Se realizaron commits descriptivos siguiendo la rúbrica, documentando la integración del Store, la creación del componente de Login y la lógica de protección de rutas privadas.
