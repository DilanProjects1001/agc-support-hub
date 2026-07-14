/* =========================================================================
   check.js - Autotest de AGC Hub de Automatización (sin navegador).
   Valida:
     1) que exista index.html y la función clasificarIntencion.
     2) que el contenido de <script> NO tenga comillas dobles (excepto dentro
        de comentarios). La regla del proyecto exige solo comillas simples.
   Uso: node check.js  ->  imprime 'check: OK' y exit 0, o el fallo y exit 1.
   ========================================================================= */
'use strict';
const fs = require('fs');
const path = require('path');

const errores = [];
const rutaHtml = path.join(__dirname, 'index.html');

if (!fs.existsSync(rutaHtml)) {
  console.error('FAIL: no se encontró index.html en ' + rutaHtml);
  process.exit(1);
}

const html = fs.readFileSync(rutaHtml, 'utf8');

// 1) Debe existir la función clasificarIntencion.
if (!html.includes('clasificarIntencion')) {
  errores.push('no se encontró la función clasificarIntencion en index.html');
}

// Extrae el contenido de todos los bloques <script>...</script>.
function extraerScripts(texto) {
  const re = /<script[^>]*>([\s\S]*?)<\/script>/gi;
  let m, out = '';
  while ((m = re.exec(texto)) !== null) { out += '\n' + m[1]; }
  return out;
}

// Elimina comentarios de bloque y de línea para no penalizar comillas en ellos.
function quitarComentarios(codigo) {
  let sinBloque = codigo.replace(/\/\*[\s\S]*?\*\//g, '');
  let sinLinea = sinBloque.replace(/\/\/[^\n]*/g, '');
  return sinLinea;
}

const script = extraerScripts(html);
if (!script.trim()) {
  errores.push('no se encontró contenido dentro de <script>');
} else {
  const codigo = quitarComentarios(script);
  // 2) No debe haber comillas dobles en el código (fuera de comentarios).
  const lineas = codigo.split('\n');
  const conComillaDoble = [];
  lineas.forEach((linea, i) => {
    if (linea.indexOf('"') !== -1) {
      conComillaDoble.push((i + 1) + ': ' + linea.trim());
    }
  });
  if (conComillaDoble.length > 0) {
    errores.push('se encontraron comillas dobles en el <script> (deben ser simples):');
    conComillaDoble.slice(0, 5).forEach(l => errores.push('   ' + l));
  }
}

// Resultado.
if (errores.length === 0) {
  console.log('check: OK');
  process.exit(0);
} else {
  console.error('FAIL - ' + errores.length + ' problema(s):');
  errores.forEach(e => console.error('  - ' + e));
  process.exit(1);
}
