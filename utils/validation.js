// Antes
function validateEmail(email) {
  return email.includes('@');
}
module.exports = { validateEmail };

function validateEmail(email) {
  // Corrección: ahora maneja emails vacíos
  if (!email || email.trim() === '') {
    return false;
  }
  return email.includes('@');
}

module.exports = { validateEmail };