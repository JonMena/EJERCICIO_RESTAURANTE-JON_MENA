import { frasesAleatorias } from './cartaMenu.js';

// Devuelve una frase aleatoria del array de arriba
export function obtenerMensajeAleatorio() {
  const indice = Math.floor(Math.random() * frasesAleatorias.length);
  return frasesAleatorias[indice];
}

// Pone la primera letra en mayúscula y el resto en minúscula
export function capitalizar(texto) {
  if (!texto) return ""; 
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}