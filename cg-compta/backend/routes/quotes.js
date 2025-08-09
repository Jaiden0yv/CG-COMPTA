const express = require('express')
const router = express.Router()
const pool = require('../db/pool')
const pdfService = require('../services/pdfService')
const emailService = require('../services/emailService')

router.post('/', async (req,res)=>{
  const { userId, clientId, items, total, reference } = req.body
  const { rows } = await pool.query('INSERT INTO quotes(user_id,client_id,items,total,reference) VALUES($1,$2,$3,$4,$5) RETURNING *', [userId, clientId, items, total, reference])
  res.json(rows[0])
})

router.get('/:id/pdf', async (req,res)=>{
  const id = req.params.id
  const { rows } = await pool.query('SELECT q.*, c.* FROM quotes q LEFT JOIN clients c ON q.client_id=c.id WHERE q.id=$1', [id])
  if(!rows[0]) return res.status(404).send('Not found')
  const html = `<html><body><h1>Devis ${rows[0].reference}</h1><pre>${JSON.stringify(rows[0].items,null,2)}</pre></body></html>`
  const pdfBuffer = await pdfService.htmlToPdf(html)
  res.set({ 'Content-Type': 'application/pdf', 'Content-Length': pdfBuffer.length })
  res.send(pdfBuffer)
})

router.post('/:id/send', async (req,res)=>{
  const id = req.params.id
  const { rows } = await pool.query('SELECT q.*, c.* FROM quotes q LEFT JOIN clients c ON q.client_id=c.id WHERE q.id=$1', [id])
  if(!rows[0]) return res.status(404).send('Not found')
  const html = `<html><body><h1>Devis ${rows[0].reference}</h1></body></html>`
  const pdfBuffer = await pdfService.htmlToPdf(html)
  await emailService.send({ to: rows[0].email, subject: `Devis ${rows[0].reference}`, text: 'Veuillez trouver le devis en pièce jointe', attachments:[{filename:'devis.pdf', content:pdfBuffer}] })
  res.json({ ok: true })
})

module.exports = router
