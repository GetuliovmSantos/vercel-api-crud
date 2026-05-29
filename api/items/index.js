'use strict';

const { lerDb, escreverDb } = require('../_lib/storage');

module.exports = function handler(req, res) {
  // GET /api/items — retorna todos os itens
  if (req.method === 'GET') {
    const { items } = lerDb();
    return res.status(200).json(items);
  }

  // POST /api/items — cria um novo item
  if (req.method === 'POST') {
    const { name, description = '' } = req.body ?? {};
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ error: '"name" é obrigatório e não pode ser vazio' });
    }

    const db = lerDb();
    const item = {
      id: db.nextId++,
      name: name.trim(),
      description: typeof description === 'string' ? description.trim() : '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.items.push(item);
    escreverDb(db);

    return res.status(201).json(item);
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: `Método ${req.method} não permitido` });
};
