function formatarTexto(texto) {
  if (typeof texto !== 'string') return '';

  return texto
    .split(' ')
    .map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1).toLowerCase())
    .join(' ');
}

module.exports = formatarTexto;
