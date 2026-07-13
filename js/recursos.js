/* Repositorio Educativo de Recursos Digitales para Inglés (Grado Tercero)
   Resource Operations - recursos.js
   Lógica de filtrado, ordenamiento y carga de recursos */

window.ResourceOperations = {
  // Filtrar una lista de recursos por múltiples criterios
  filter: (resources, criteria = {}) => {
    return resources.filter(resource => {
      // Filtrar por Habilidad
      if (criteria.habilidad && criteria.habilidad !== 'all') {
        if (resource.habilidad.toLowerCase() !== criteria.habilidad.toLowerCase()) {
          return false;
        }
      }
      
      // Filtrar por Nivel
      if (criteria.nivel && criteria.nivel !== 'all') {
        if (resource.nivel.toLowerCase() !== criteria.nivel.toLowerCase()) {
          return false;
        }
      }
      
      // Filtrar por Grado (Aunque el repositorio es de 3ro, soportamos filtros futuros)
      if (criteria.grado && criteria.grado !== 'all') {
        if (resource.grado !== criteria.grado) {
          return false;
        }
      }
      
      // Filtrar por Tipo de recurso
      if (criteria.tipo && criteria.tipo !== 'all') {
        if (resource.tipo.toLowerCase() !== criteria.tipo.toLowerCase()) {
          return false;
        }
      }
      
      // Filtrar por DBA
      if (criteria.dba && criteria.dba !== 'all') {
        if (resource.DBA.toLowerCase() !== criteria.dba.toLowerCase()) {
          return false;
        }
      }
      
      return true;
    });
  },

  // Ordenar una lista de recursos
  sort: (resources, sortBy = 'recientes') => {
    const list = [...resources];
    switch (sortBy) {
      case 'recientes':
        // Ordenar por fecha de más reciente a más antiguo
        return list.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
        
      case 'valorados':
        // Ordenar por calificación de más alta a más baja
        return list.sort((a, b) => b.calificacion - a.calificacion);
        
      case 'nombre-asc':
        // Ordenar de A-Z por título
        return list.sort((a, b) => a.titulo.localeCompare(b.titulo));
        
      default:
        return list;
    }
  }
};
