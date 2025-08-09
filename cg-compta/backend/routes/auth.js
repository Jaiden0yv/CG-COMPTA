const express = require('express')
const router = express.Router()
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const pool = require('../db/pool')

router.post('/register', async (req,res)=>{
  try{
    const { email, password, name } = req.body
    const hashed = await bcrypt.hash(password, 10)
    const result = await pool.query('INSERT INTO users(email,password_hash,name) VALUES($1,$2,$3) RETURNING id,email,name', [email, hashed, name])
    res.json({ user: result.rows[0] })
  }catch(e){ console.error(e); res.status(500).json({error:'server'}) }
})

router.post('/login', async (req,res)=>{
  try{
    const { email, password } = req.body
    const { rows } = await pool.query('SELECT * FROM users WHERE email=$1', [email])
    if(!rows[0]) return res.status(401).json({ error: 'Invalid' })
    const user = rows[0]
    const ok = await bcrypt.compare(password, user.password_hash)
    if(!ok) return res.status(401).json({ error: 'Invalid' })
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.json({ token })
  }catch(e){ console.error(e); res.status(500).json({error:'server'}) }
})

module.exports = router
