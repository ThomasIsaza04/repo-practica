// Servicio API con manejo de errores centralizado

// Antes de la refactorización, el código tenía manejo de errores duplicado
// Ahora extraemos la lógica común en una función reutilizable

/**
 * Función centralizada para manejo de errores
 * @param {Error} error - El error capturado
 * @param {string} context - Contexto donde ocurrió el error
 */
function handleError(error, context = 'API') {
  console.error(`[${context}] Error:`, error.message);
  
  // Log adicional para debugging
  if (error.stack) {
    console.error('Stack trace:', error.stack);
  }
  
  throw error;
}

/**
 * Realiza una petición HTTP genérica
 * @param {string} url - URL del endpoint
 * @param {object} options - Opciones de fetch
 */
async function fetchData(url, options = {}) {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    handleError(error, 'fetchData');
  }
}

/**
 * Obtiene información de un usuario
 * @param {number} id - ID del usuario
 */
async function getUser(id) {
  try {
    return await fetchData(`/api/users/${id}`);
  } catch (error) {
    handleError(error, 'getUser');
  }
}

/**
 * Crea un nuevo usuario
 * @param {object} userData - Datos del usuario
 */
async function createUser(userData) {
  try {
    return await fetchData('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
  } catch (error) {
    handleError(error, 'createUser');
  }
}

module.exports = {
  handleError,
  fetchData,
  getUser,
  createUser
};