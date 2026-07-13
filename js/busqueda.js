/* Repositorio Educativo de Recursos Digitales para Inglés (Grado Tercero)
   Search Engine - busqueda.js
   Implementa la búsqueda dinámica con normalización de caracteres e índices de metadatos */

window.SearchEngine = {
  // Quitar acentos y caracteres especiales para hacer búsquedas difusas robustas
  normalizeText: (text) => {
    if (!text) return '';
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Elimina acentos
      .trim();
  },

  // Buscar recursos por texto libre (Título, Tema, Autor, Palabras clave, Descripción)
  search: (resources, query = '') => {
    const cleanQuery = window.SearchEngine.normalizeText(query);
    
    if (!cleanQuery) return resources;
    
    return resources.filter(resource => {
      const titulo = window.SearchEngine.normalizeText(resource.titulo);
      const tema = window.SearchEngine.normalizeText(resource.tema);
      const autor = window.SearchEngine.normalizeText(resource.autor);
      const descripcion = window.SearchEngine.normalizeText(resource.descripcion);
      
      // Buscar en palabras clave
      const matchPalabrasClave = resource.palabrasClave.some(tag => 
        window.SearchEngine.normalizeText(tag).includes(cleanQuery)
      );
      
      return titulo.includes(cleanQuery) || 
             tema.includes(cleanQuery) || 
             autor.includes(cleanQuery) || 
             descripcion.includes(cleanQuery) || 
             matchPalabrasClave;
    });
  }
};
