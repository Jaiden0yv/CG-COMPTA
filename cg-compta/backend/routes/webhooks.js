const express = require('express')
const router = express.Router()
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || '')

router.post('/stripe', express.raw({type: 'application/json'}), (req,res)=>{
  // webhook handler placeholder - configure signature in production
  res.json({received:true})
})

module.exports = router
