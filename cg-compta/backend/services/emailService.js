const nodemailer = require('nodemailer')
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
})

async function send({ to, subject, text, attachments }){
  await transporter.sendMail({ from: process.env.FROM_EMAIL, to, subject, text, attachments })
}

module.exports = { send }
