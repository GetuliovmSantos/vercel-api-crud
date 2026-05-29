'use strict';

const { lerDb, escreverDb } = require('../_lib/storage');

module.exports = function handler(req, res) {
  const id = parseInt(req.query.id, 10);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'ID deve ser um número inteiro positivo' });
  }

  const db = lerDb();
  const idx = db.items.findIndex((item) => item.id === id);

  // GET /api/items/:id — busca um item pelo ID
  if (req.method === 'GET') {
    if (idx === -1) return res.status(404).json({ error: `Item ${id} não encontrado` });
    return res.status(200).json(db.items[idx]);
  }

  // PUT /api/items/:id — atualiza name e/ou description
  if (req.method === 'PUT') {
    if (idx === -1) return res.status(404).json({ error: `Item ${id} não encontrado` });

    const { name, description } = req.body ?? {};
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ error: '"name" é obrigatório e não pode ser vazio' });
    }

    db.items[idx] = {
      ...db.items[idx],
      name: name.trim(),
      description: description !== undefined
        ? (typeof description === 'string' ? description.trim() : '')
        : db.items[idx].description,
      updatedAt: new Date().toISOString(),
    };
    escreverDb(db);

    return res.status(200).json(db.items[idx]);
  }

  // DELETE /api/items/:id — remove e retorna o item deletado
  if (req.method === 'DELETE') {
    if (idx === -1) return res.status(404).json({ error: `Item ${id} não encontrado` });
    const [deletado] = db.items.splice(idx, 1);
    escreverDb(db);
    return res.status(200).json(deletado);
  }

  res.setHeader('Allow', 'GET, PUT, DELETE');
  return res.status(405).json({ error: `Método ${req.method} não permitido` });
};
