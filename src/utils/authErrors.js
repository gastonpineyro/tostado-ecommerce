const MESSAGES = {
  "auth/invalid-email": "El email no tiene un formato válido.",
  "auth/missing-password": "Ingresá tu contraseña.",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
  "auth/email-already-in-use": "Ya existe una cuenta con ese email. Probá iniciar sesión.",
  "auth/invalid-credential": "Email o contraseña incorrectos.",
  "auth/wrong-password": "Email o contraseña incorrectos.",
  "auth/user-not-found": "No existe una cuenta con ese email.",
  "auth/user-disabled": "Esta cuenta fue deshabilitada.",
  "auth/too-many-requests": "Demasiados intentos. Esperá unos minutos y volvé a probar.",
  "auth/network-request-failed": "No hay conexión. Revisá tu internet e intentá de nuevo.",
  "auth/unauthorized-domain": "Este dominio no está autorizado para iniciar sesión.",
  "auth/operation-not-allowed": "El acceso con email y contraseña no está habilitado.",
};

export const getAuthErrorMessage = (error) =>
  MESSAGES[error?.code] ?? "Ocurrió un error inesperado. Intentá de nuevo.";
