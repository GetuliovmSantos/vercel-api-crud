'use strict';

const fs = require('fs');

const DB_PATH = '/tmp/items-db.json';
const PADRAO = { items: [], nextId: 1 };

function lerDb() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      escreverDb(PADRAO);
      return structuredClone(PADRAO);
    }
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch {
    return structuredClone(PADRAO);
  }
}

function escreverDb(dados) {
  // Escreve em arquivo temporário e depois renomeia — troca atômica no tmpfs do Lambda.
  const tmp = `${DB_PATH}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(dados));
  fs.renameSync(tmp, DB_PATH);
}

module.exports = { lerDb, escreverDb };
