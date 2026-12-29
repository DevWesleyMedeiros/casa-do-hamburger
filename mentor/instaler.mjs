#!/usr/bin/env node
// Acrescenta (ou remove) o bloco do mentor. Rode na raiz do projeto.
import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';

const START = '<!-- mentor:inicio -->';
const END = '<!-- mentor:fim -->';
const remove = process.argv.includes('--remover');

if (!existsSync('mentor/MENTOR.md')) {
  console.error('Rode na raiz do projeto, com a pasta mentor/ dentro dela.');
  process.exit(1);
}

function apply(file, body) {
  const current = existsSync(file) ? readFileSync(file, 'utf8') : '';
  const eol = current.includes('\r\n') ? '\r\n' : '\n';
  const block = new RegExp(`(\\r?\\n)*${START}[\\s\\S]*?${END}(\\r?\\n)?`);
  let next = current.replace(block, eol);
  if (!remove) {
    const text = [START, '', ...body, '', END].join(eol);
    next = next.trimEnd() ? `${next.trimEnd()}${eol}${eol}${text}${eol}` : `${text}${eol}`;
  } else if (next !== current) {
    next = next.trimEnd() ? `${next.trimEnd()}${eol}` : '';
  }
  if (next !== current) {
    if (remove && !next.trim()) unlinkSync(file);
    else writeFileSync(file, next);
  }
  console.log(`${file}: ${next === current ? 'sem alteração' : 'atualizado'}`);
}

apply('AGENTS.md', [
  '## Mentor de estudos',
  '',
  'Quando o pedido citar "mentor" ou for de explicação, estudo, interpretação de documentos, revisão de fundamentos, glossário,',
  'diagramas, dúvidas de comportamento ou planejamento de features, leia `mentor/MENTOR.md`',
  'e siga o roteamento de lá. As demais regras deste arquivo continuam valendo.',
]);

const claude = existsSync('CLAUDE.md') ? readFileSync('CLAUDE.md', 'utf8') : '';
const alreadyImports = claude.includes('@AGENTS.md') && !claude.includes(START);
if (!alreadyImports) apply('CLAUDE.md', ['@AGENTS.md']);
