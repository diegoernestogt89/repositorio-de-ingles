/* Repositorio Educativo de Recursos Digitales para Inglés (Grado Tercero)
   UI Rendering Engine - ui.js
   Maneja la inyección dinámica de HTML, cards, tablas de administración y estados visuales */

window.UI = {
  // 1. GENERAR EL TEMPLATE DE UNA TARJETA DE RECURSO
  createResourceCard: (resource) => {
    const skillClass = resource.habilidad.toLowerCase();
    const ratingStars = window.UI.renderStars(resource.calificacion);
    
    // Iconos Bootstrap de acuerdo a la habilidad
    let iconClass = 'bi-file-earmark-text';
    if (skillClass === 'listening') iconClass = 'bi-headphones';
    if (skillClass === 'reading') iconClass = 'bi-book';
    if (skillClass === 'writing') iconClass = 'bi-pencil-square';
    if (skillClass === 'speaking') iconClass = 'bi-mic';

    return `
      <div class="col-sm-12 col-md-6 col-lg-4 mb-4 fade-in-up">
        <div class="resource-card">
          <div class="resource-img-container">
            <span class="resource-badge-skill badge-${skillClass}">
              <i class="bi ${iconClass} me-1"></i>${resource.habilidad}
            </span>
            <i class="bi ${iconClass}"></i>
          </div>
          <div class="resource-card-body">
            <h5 class="resource-title">${resource.titulo}</h5>
            <p class="resource-desc">${resource.descripcion}</p>
            <div class="resource-meta">
              <span class="badge-meta badge-meta-level">${resource.nivel}</span>
              <span class="badge-meta badge-meta-dba">${resource.DBA}</span>
              <span class="badge-meta"><i class="bi bi-clock me-1"></i>${resource.duracion}</span>
            </div>
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div class="rating-stars">
                ${ratingStars}
                <span class="ms-1 text-muted text-xs">(${resource.calificacion || 'Sin notas'})</span>
              </div>
            </div>
            <div class="resource-actions">
              <a href="detalle.html?id=${resource.id}" class="btn btn-card-view btn-sm text-center d-flex align-items-center justify-content-center">
                <i class="bi bi-eye me-1"></i> Ver detalles
              </a>
              <a href="${resource.archivo}" download class="btn btn-card-download" title="Descargar recurso">
                <i class="bi bi-download"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // 2. RENDERIZAR LA REJILLA DE TARJETAS
  renderResourceGrid: (containerId, resources) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (resources.length === 0) {
      container.innerHTML = `
        <div class="col-12 text-center py-5">
          <i class="bi bi-search text-muted" style="font-size: 3rem;"></i>
          <h4 class="mt-3 text-muted">No encontramos recursos didácticos</h4>
          <p class="text-muted">Prueba buscando otra palabra clave o cambiando los filtros.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = resources.map(res => window.UI.createResourceCard(res)).join('');
  },

  // 3. GENERAR ESTRELLAS DE CALIFICACIÓN
  renderStars: (rating) => {
    let starsHtml = '';
    const roundedRating = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= roundedRating) {
        starsHtml += '<i class="bi bi-star-fill text-warning me-1"></i>';
      } else {
        starsHtml += '<i class="bi bi-star text-muted me-1"></i>';
      }
    }
    return starsHtml;
  },

  // 4. CHEQUEAR LA RUTA PROTEGIDA (SEGURIDAD FRONTEND)
  checkProtection: (requiredRole) => {
    const currentUser = window.AuthService.getCurrentUser();
    if (!currentUser) {
      window.location.href = 'login.html?redirect=' + encodeURIComponent(window.location.pathname);
      return false;
    }
    
    if (requiredRole && currentUser.role !== requiredRole) {
      window.location.href = '404.html';
      return false;
    }
    return true;
  },

  // 5. INICIALIZAR NAVBAR COMÚN
  setupNavbar: () => {
    const navItems = document.querySelectorAll('.navbar-custom .nav-link');
    const currentPath = window.location.pathname.split("/").pop();
    
    navItems.forEach(item => {
      const itemPath = item.getAttribute('href');
      if (itemPath === currentPath) {
        item.parentElement.classList.add('active');
      } else {
        item.parentElement.classList.remove('active');
      }
    });

    // Cambiar botón de Login si está logueado
    const loginBtnContainer = document.getElementById('loginBtnContainer');
    if (loginBtnContainer) {
      const user = window.AuthService.getCurrentUser();
      if (user) {
        let dashboardUrl = 'login.html';
        if (user.role === 'teacher') dashboardUrl = 'docente.html';
        if (user.role === 'admin') dashboardUrl = 'administrador.html';
        
        loginBtnContainer.innerHTML = `
          <div class="dropdown">
            <button class="btn btn-login dropdown-toggle d-flex align-items-center gap-2" type="button" id="userMenu" data-bs-toggle="dropdown" aria-expanded="false">
              <i class="bi bi-person-circle"></i> ${user.nombre.split(' ')[0]}
            </button>
            <ul class="dropdown-menu dropdown-menu-end border-2 shadow-sm rounded-3" aria-labelledby="userMenu">
              <li><a class="dropdown-item fw-bold text-primary" href="${dashboardUrl}"><i class="bi bi-speedometer2 me-2"></i>Mi Panel</a></li>
              <li><hr class="dropdown-divider"></li>
              <li><button class="dropdown-item text-danger fw-bold" id="btnLogout"><i class="bi bi-box-arrow-right me-2"></i>Cerrar Sesión</button></li>
            </ul>
          </div>
        `;
        
        document.getElementById('btnLogout').addEventListener('click', () => {
          window.AuthService.logout();
        });
      }
    }
  }
};
