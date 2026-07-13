# Repositorio Educativo de Recursos Digitales para Inglés (Grado Tercero de Primaria)

Este es un proyecto completo, responsive y escalable diseñado para que docentes, estudiantes y administradores puedan gestionar y consultar recursos educativos digitales organizados por habilidades comunicativas del idioma inglés, alineados con los Derechos Básicos de Aprendizaje (DBA) de Colombia.

---

## 📂 Estructura del Proyecto

El repositorio está organizado con una arquitectura limpia y modular de frontend:

```text
/
├── index.html            # Página de Inicio (Hero, habilidades, destacados)
├── recursos.html         # Catálogo interactivo con filtrado y ordenamiento dinámico
├── detalle.html          # Vista detallada de recurso (Metadatos, descargas y comentarios)
├── login.html            # Portal de acceso para Docentes y Administradores
├── docente.html          # Panel del Docente (Formulario de publicación y mis recursos)
├── administrador.html    # Panel de Administración (Moderación, aprobación y estadísticas)
├── 404.html              # Página personalizada de error 404
├── README.md             # Guía técnica de ejecución y despliegue (Este archivo)
├── css/
│   ├── style.css         # Hoja de estilos principal (Tokens de diseño y estructura)
│   ├── responsive.css    # Diseños responsivos adaptados para 320px, 768px, 1024px y 1920px
│   └── animations.css    # Micro-animaciones, efectos de hover y entradas visuales
├── js/
│   ├── main.js           # Core del sistema: Auth mock y persistencia local (localStorage)
│   ├── recursos.js       # Operaciones de filtrado por habilidad/nivel/DBA/tipo y orden
│   ├── busqueda.js       # Motor de búsqueda difusa con normalización de caracteres
│   └── ui.js             # Renderizador de layouts, estrellas, protección de rutas y navbar
└── data/
    └── recursos.json     # Base de datos inicial con exactamente 40 recursos educativos
```

---

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructuración semántica de las páginas.
- **CSS3 (Custom Properties & Grid/Flexbox)**: Diseño adaptativo y micro-interacciones.
- **JavaScript (ES6+)**: Lógica dinámica, filtrado dinámico, simulación de base de datos e integración de Firebase simulada.
- **Bootstrap 5 & Bootstrap Icons**: Aceleración de maquetación y sets de iconos modernos.
- **Google Fonts (Poppins)**: Tipografía escolar-profesional.

---

## 🚀 Instrucciones de Ejecución Local

Dado que el proyecto carga datos dinámicamente desde el archivo local `data/recursos.json` a través de la API `fetch`, las políticas de seguridad de los navegadores modernos (CORS) requieren que se ejecute a través de un servidor web local (no haciendo doble clic directamente en el archivo `index.html`).

Sigue cualquiera de estas opciones fáciles para iniciarlo:

### Opción A: Usando Python (Preinstalado en la mayoría de sistemas)
Abre una terminal en la carpeta raíz del proyecto y ejecuta:
```bash
python -m http-server 8000
```
Luego, ingresa en tu navegador a: [http://localhost:8000](http://localhost:8000)

### Opción B: Usando Node.js (npm)
Si tienes Node.js instalado, ejecuta en la terminal:
```bash
npx http-server -p 8000
```
Luego, ingresa en tu navegador a: [http://localhost:8000](http://localhost:8000)

### Opción C: VS Code Live Server
Si usas Visual Studio Code, puedes instalar la extensión **Live Server** y hacer clic en el botón **"Go Live"** en la barra de estado inferior.

---

## 🔑 Cuentas de Acceso de Prueba (Mock Auth)

Para probar los diferentes roles y flujos en `login.html`, utiliza las siguientes credenciales simuladas:

| Rol | Correo Electrónico | Contraseña | Acciones que puede realizar |
| :--- | :--- | :--- | :--- |
| **Docente** | `teacher@recursos.edu` | `docente123` | Subir nuevos recursos, ver estado de revisión (aprobado/pendiente/rechazado), ver su perfil y eliminar sus publicaciones. |
| **Administrador** | `admin@recursos.edu` | `admin123` | Moderar la cola de recursos pendientes (Aprobar/Rechazar), ver estadísticas del sistema y gestionar usuarios. |

---

## 📦 Preparación e Integración de Firebase

El archivo `js/main.js` define interfaces limpias y desacopladas (`window.AuthService` y `window.ResourceService`). Para conectar una base de datos real de **Firebase (Auth, Firestore y Storage)**, sigue estos pasos:

### 1. Inicialización en tu Proyecto
Agrega los SDKs de Firebase en la sección `<head>` de los archivos HTML (o instálalos mediante bundlers si deseas empaquetar):
```html
<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/9.x.x/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/9.x.x/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/9.x.x/firebase-firestore.js";
  import { getStorage } from "https://www.gstatic.com/firebasejs/9.x.x/firebase-storage.js";

  const firebaseConfig = {
    apiKey: "TU_API_KEY",
    authDomain: "TU_PROJECT_ID.firebaseapp.com",
    projectId: "TU_PROJECT_ID",
    storageBucket: "TU_PROJECT_ID.appspot.com",
    messagingSenderId: "TU_SENDER_ID",
    appId: "TU_APP_ID"
  };

  const app = initializeApp(firebaseConfig);
  window.auth = getAuth(app);
  window.db = getFirestore(app);
  window.storage = getStorage(app);
</script>
```

### 2. Actualizar `js/main.js`
Reemplaza los métodos ficticios por las llamadas asíncronas reales de Firebase SDK:

- **Autenticación (Firebase Auth)**:
  ```javascript
  // Reemplazar login por:
  signInWithEmailAndPassword(window.auth, email, password);
  // Reemplazar logout por:
  signOut(window.auth);
  ```

- **Base de Datos (Firestore)**:
  ```javascript
  // Reemplazar ResourceService.create por:
  await addDoc(collection(window.db, "recursos"), nuevoRecurso);
  // Reemplazar ResourceService.update por:
  await updateDoc(doc(window.db, "recursos", id), updatedFields);
  ```

- **Almacenamiento (Firebase Storage)**:
  ```javascript
  // Para subir los archivos físicos de los recursos:
  const storageRef = ref(window.storage, `archivos/${file.name}`);
  await uploadBytes(storageRef, file);
  const downloadUrl = await getDownloadURL(storageRef);
  ```

---

## 🌐 Instrucciones de Despliegue en Producción

### Despliegue en Vercel (Rápido y Gratuito)
1. Instala el CLI de Vercel globalmente o crea una cuenta en [vercel.com](https://vercel.com).
2. Conecta tu repositorio de GitHub a tu cuenta de Vercel.
3. Importa este proyecto. Vercel detectará automáticamente que es un sitio web estático (HTML/CSS/JS) y lo desplegará en menos de 1 minuto, dándote una URL HTTPS pública y segura.
4. *Opcional con Vercel CLI:* Ejecuta en tu terminal en la carpeta raíz:
   ```bash
   npm install -g vercel
   vercel
   ```

### Despliegue en Firebase Hosting
1. Instala Firebase Tools en tu computadora:
   ```bash
   npm install -g firebase-tools
   ```
2. Inicia sesión en Firebase y configura tu proyecto local:
   ```bash
   firebase login
   firebase init hosting
   ```
3. Selecciona tu proyecto creado en la consola de Firebase.
4. Cuando te pregunte: *"What do you want to use as your public directory?"*, escribe `.` (el directorio raíz del proyecto contiene tu `index.html`).
5. Cuando te pregunte: *"Configure as a single-page app?"*, selecciona `No` (ya que es un sitio multipágina estático con enlaces directos).
6. Ejecuta el comando final para subir los archivos a los servidores globales de Google:
   ```bash
   firebase deploy --only hosting
   ```
   ¡Tu repositorio de inglés estará en línea de inmediato!
