const express = require('express')
const router = express.Router()
const pool = require('../db/pool')

router.get('/', async (req,res)=>{
  const { rows } = await pool.query('SELECT * FROM clients ORDER BY created_at DESC LIMIT 50')
  res.json(rows)
})

router.post('/', async (req,res)=>{
  const { name, email, phone, address, user_id } = req.body
  const { rows } = await pool.query('INSERT INTO clients(user_id,name,email,phone,address) VALUES($1,$2,$3,$4,$5) RETURNING *', [user_id,name,email,phone,address])
  res.json(rows[0])
})

module.exports = router
