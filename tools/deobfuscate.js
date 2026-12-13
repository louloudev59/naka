#!/usr/bin/env node
/*
 * Déobfuscateur ciblé pour les bundles javascript-obfuscator de l'APK Naka.
 * - repère la fonction "tableau de chaînes", le décodeur et l'IIFE de rotation ;
 * - les exécute seules dans un bac à sable vm (aucun autre code n'est exécuté) ;
 * - remplace les appels alias(0xNNN) par la chaîne décodée.
 * Usage : node tools/deobfuscate.js <dossier_entrée> <dossier_sortie>
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function matchBrace(src, openIdx) {
  // openIdx pointe sur '{' ; renvoie l'index du '}' correspondant (gère chaînes/regex simples)
  let depth = 0, i = openIdx, q = null;
  for (; i < src.length; i++) {
    const c = src[i];
    if (q) {
      if (c === '\\') { i++; continue; }
      if (c === q) q = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) return i; }
  }
  return -1;
}

function extractFunction(src, re) {
  const m = re.exec(src);
  if (!m) return null;
  const open = src.indexOf('{', m.index);
  const close = matchBrace(src, open);
  return { name: m[1], text: src.slice(m.index, close + 1), start: m.index, end: close + 1 };
}

function deobfuscate(src) {
  const decRe = /function ([\w$]+)\(([\w$]+),[\w$]+\)\{\2=\2-0x[0-9a-f]+;(?:var|const|let) [\w$]+=([\w$]+)\(\)/;
  const dm = decRe.exec(src);
  if (!dm) return null;
  const dec = extractFunction(src, decRe);
  const arrName = dm[3].replace(/\$/g, '\\$');
  const arr = extractFunction(src, new RegExp('function (' + arrName + ')\\(\\)\\{'));
  if (!arr) return null;
  // IIFE de rotation : (function(x,y){ ... }(ARR,0xNNNN));
  const rotCall = new RegExp('\\}\\(' + arr.name.replace(/\$/g, '\\$') + ',(0x[0-9a-f]+)\\)\\)');
  const rm = rotCall.exec(src);
  let rotText = '';
  if (rm) {
    // remonter jusqu'au "(function(" correspondant
    const startIdx = src.lastIndexOf('(function(', rm.index);
    rotText = src.slice(startIdx, rm.index + rm[0].length) + ';';
  }
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(arr.text + '\n' + dec.text + '\n' + rotText + '\nthis.__dec=' + dec.name + ';', sandbox, { timeout: 5000 });
  const decode = sandbox.__dec;

  // alias du décodeur : var X=dec / const Y=X ...
  const aliases = new Set([dec.name]);
  let changed = true;
  const aliasRe = /(?:var|const|let|,)\s*([\w$]+)=([\w$]+)(?=[,;])/g;
  while (changed) {
    changed = false;
    let m;
    aliasRe.lastIndex = 0;
    while ((m = aliasRe.exec(src))) {
      if (aliases.has(m[2]) && !aliases.has(m[1])) { aliases.add(m[1]); changed = true; }
    }
  }
  let count = 0;
  const out = src.replace(/([\w$]+)\((0x[0-9a-f]+)\)/g, (all, fn, hex) => {
    if (!aliases.has(fn)) return all;
    try {
      const s = decode(parseInt(hex, 16));
      if (typeof s !== 'string') return all;
      count++;
      return JSON.stringify(s);
    } catch (e) { return all; }
  });
  // simplification x["prop"] -> x.prop
  const pretty = out.replace(/\[\"([A-Za-z_$][\w$]*)\"\]/g, '.$1');
  return { code: pretty, count, decoder: dec.name, aliases: aliases.size };
}

const inDir = process.argv[2];
const outDir = process.argv[3];
fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(inDir)) {
  if (!f.endsWith('.js') || f.includes('legacy') || f.startsWith('hls') || f.startsWith('vendor')) continue;
  const src = fs.readFileSync(path.join(inDir, f), 'utf8');
  try {
    const r = deobfuscate(src);
    if (!r) { console.log('IGNORÉ (pas d\'obfuscation détectée):', f); continue; }
    fs.writeFileSync(path.join(outDir, f), r.code);
    console.log('OK', f, '-', r.count, 'chaînes décodées, décodeur', r.decoder, '(', r.aliases, 'alias )');
  } catch (e) {
    console.log('ÉCHEC', f, e.message);
  }
}
