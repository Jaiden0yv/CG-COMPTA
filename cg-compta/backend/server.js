require('dotenv').config()
const express = require('express')
const cors = require('cors')
const app = express()
const port = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.use('/api/auth', require('./routes/auth'))
app.use('/api/clients', require('./routes/clients'))
app.use('/api/quotes', require('./routes/quotes'))
app.use('/api/invoices', require('./routes/invoices'))
app.use('/api/webhooks', require('./routes/webhooks'))

app.get('/', (req,res)=>res.send('CG COMPTA backend'))

app.listen(port, ()=>console.log(`Server running on ${port}`))
