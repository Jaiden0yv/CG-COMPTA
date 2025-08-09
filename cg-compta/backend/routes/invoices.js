const express = require('express')
const router = express.Router()
const pool = require('../db/pool')

router.post('/', async (req,res)=>{
  const { userId, clientId, items, total, reference } = req.body
  const { rows } = await pool.query('INSERT INTO invoices(user_id,client_id,items,total,reference) VALUES($1,$2,$3,$4,$5) RETURNING *', [userId, clientId, items, total, reference])
  res.json(rows[0])
})

router.get('/', async (req,res)=>{
  const { rows } = await pool.query('SELECT * FROM invoices ORDER BY created_at DESC LIMIT 100')
  res.json(rows)
})

module.exports = router
