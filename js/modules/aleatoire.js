/** Nombre décimal au hasard entre min (inclus) et max (exclu). */
export function aleatoire(min, max) {
  return Math.random() * (max - min) + min;
}
