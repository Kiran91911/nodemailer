import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import Mail from './mainBackend.js';

const app = express();


app.get('/', (req, res) => {
  res.send('Hello World');

  const mail =new Mail();
  mail.setTo(process.env.TO_EMAIL);
  mail.setSubject('Hello From KiranKumar');
  mail.setText('Hello from kiranKumar, this is a test email sent using nodemailer and express.js');
  mail.send()
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});