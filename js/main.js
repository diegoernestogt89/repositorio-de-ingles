/* Repositorio Educativo de Recursos Digitales para Inglés (Grado Tercero)
   Main JS Core - main.js
   Maneja la base de datos simulada local, la autenticación y la preparación para Firebase */

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar base de datos y sesion
  initializeApp();
});

// ==========================================================================
// 1. INICIALIZACIÓN DEL PROYECTO
// ==========================================================================
async function initializeApp() {
  // Cargar recursos por defecto si no existen en LocalStorage
  if (!localStorage.getItem('recursos')) {
    try {
      const response = await fetch('data/recursos.json');
      if (response.ok) {
        const defaultResources = await response.json();
        localStorage.setItem('recursos', JSON.stringify(defaultResources));
        console.log('Base de datos simulada inicializada con recursos.json');
      } else {
        console.error('No se pudo leer data/recursos.json para inicializar la BD.');
      }
    } catch (error) {
      console.error('Error al inicializar la base de datos local:', error);
    }
  }
  
  // Disparar evento para indicar que la app está lista
  document.dispatchEvent(new CustomEvent('appReady'));
}

// ==========================================================================
// 2. MOCK FIREBASE AUTHENTICATION (window.AuthService)
// ==========================================================================
/*
  CÓMO CONECTAR CON FIREBASE AUTH:
  1. Agrega los SDKs de Firebase en tus archivos HTML.
  2. Inicializa Firebase: const app = initializeApp(firebaseConfig);
  3. Obtén auth: const auth = getAuth(app);
  4. Reemplaza las funciones de abajo por:
     - login: signInWithEmailAndPassword(auth, email, password)
     - logout: signOut(auth)
     - getCurrentUser: auth.currentUser
*/
window.AuthService = {
  login: async (email, password) => {
    // Simular retraso de red de Firebase
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const formattedEmail = email.toLowerCase().trim();
    
    // Cuentas de demostración
    if (formattedEmail === 'teacher@recursos.edu' && password === 'docente123') {
      const user = { email: formattedEmail, role: 'teacher', nombre: 'Prof. Carolina Rojas' };
      localStorage.setItem('currentUser', JSON.stringify(user));
      return user;
    } else if (formattedEmail === 'admin@recursos.edu' && password === 'admin123') {
      const user = { email: formattedEmail, role: 'admin', nombre: 'Administrador Principal' };
      localStorage.setItem('currentUser', JSON.stringify(user));
      return user;
    } else {
      throw new Error('Correo o contraseña incorrectos. Usa (teacher@recursos.edu / docente123) o (admin@recursos.edu / admin123).');
    }
  },
  
  logout: () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
  },
  
  getCurrentUser: () => {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  },
  
  isAuthenticated: () => {
    return localStorage.getItem('currentUser') !== null;
  },
  
  hasRole: (role) => {
    const user = window.AuthService.getCurrentUser();
    return user && user.role === role;
  }
};

// ==========================================================================
// 3. MOCK FIRESTORE & STORAGE SERVICE (window.ResourceService)
// ==========================================================================
/*
  CÓMO CONECTAR CON FIRESTORE / STORAGE:
  1. Obtén db: const db = getFirestore(app);
  2. Obtén storage: const storage = getStorage(app);
  3. Reemplaza ResourceService con llamadas directas a Firebase Firestore SDK:
     - collection(db, "recursos")
     - addDoc, updateDoc, deleteDoc, query, where, getDocs, etc.
*/
window.ResourceService = {
  // Obtener todos los recursos del localStorage (con o sin filtros de estado)
  getAll: () => {
    const recursosStr = localStorage.getItem('recursos');
    return recursosStr ? JSON.parse(recursosStr) : [];
  },
  
  // Obtener solo recursos aprobados
  getAllApproved: () => {
    const all = window.ResourceService.getAll();
    return all.filter(r => r.estado === 'aprobado');
  },
  
  // Obtener recurso por ID
  getById: (id) => {
    const all = window.ResourceService.getAll();
    return all.find(r => r.id === id) || null;
  },
  
  // Crear un nuevo recurso (por defecto en estado 'pendiente')
  create: async (recursoData) => {
    await new Promise(resolve => setTimeout(resolve, 800)); // Delay simulado
    const all = window.ResourceService.getAll();
    
    const nuevoRecurso = {
      id: `res-${Date.now()}`,
      titulo: recursoData.titulo,
      descripcion: recursoData.descripcion,
      habilidad: recursoData.habilidad,
      tema: recursoData.tema,
      grado: recursoData.grado || "3",
      DBA: recursoData.DBA,
      nivel: recursoData.nivel,
      tipo: recursoData.tipo,
      autor: recursoData.autor || "Docente Invitado",
      fecha: new Date().toISOString().split('T')[0],
      duracion: recursoData.duracion || "15 min",
      idioma: recursoData.idioma || "Inglés",
      licencia: recursoData.licencia || "Creative Commons BY-NC-SA",
      palabrasClave: recursoData.palabrasClave || [],
      imagen: `img/${recursoData.habilidad.toLowerCase()}.png`,
      archivo: recursoData.archivoUrl || "recursos/mock_download.pdf", // Mock path/URL
      calificacion: 0.0,
      comentarios: [],
      estado: "pendiente" // Va a revisión del administrador
    };
    
    all.push(nuevoRecurso);
    localStorage.setItem('recursos', JSON.stringify(all));
    return nuevoRecurso;
  },
  
  // Actualizar un recurso (aprobar, rechazar, editar)
  update: async (id, updatedFields) => {
    const all = window.ResourceService.getAll();
    const index = all.findIndex(r => r.id === id);
    
    if (index !== -1) {
      all[index] = { ...all[index], ...updatedFields };
      localStorage.setItem('recursos', JSON.stringify(all));
      return all[index];
    }
    throw new Error('El recurso no existe.');
  },
  
  // Eliminar recurso
  delete: async (id) => {
    let all = window.ResourceService.getAll();
    all = all.filter(r => r.id !== id);
    localStorage.setItem('recursos', JSON.stringify(all));
    return true;
  },
  
  // Agregar un comentario y calificar un recurso
  addComment: async (id, commentData) => {
    const all = window.ResourceService.getAll();
    const index = all.findIndex(r => r.id === id);
    
    if (index !== -1) {
      const recurso = all[index];
      
      const nuevoComentario = {
        usuario: commentData.usuario || "Estudiante",
        fecha: new Date().toISOString().split('T')[0],
        comentario: commentData.comentario,
        calificacion: parseFloat(commentData.calificacion)
      };
      
      recurso.comentarios.push(nuevoComentario);
      
      // Recalcular promedio de calificación
      const validCalifications = recurso.comentarios.map(c => c.calificacion).filter(val => val > 0);
      if (validCalifications.length > 0) {
        const sum = validCalifications.reduce((a, b) => a + b, 0);
        recurso.calificacion = parseFloat((sum / validCalifications.length).toFixed(1));
      }
      
      all[index] = recurso;
      localStorage.setItem('recursos', JSON.stringify(all));
      return recurso;
    }
    throw new Error('El recurso no existe.');
  }
};
