const express = require('express');
const paypal = require('paypal-rest-sdk');
const bodyParser = require('body-parser');
require('dotenv').config();  // Carica le variabili dal file .env

const app = express();
app.use(bodyParser.json());

// Configura PayPal con le variabili d'ambiente
paypal.configure({
  mode: 'sandbox',  // Usa 'live' in produzione
  client_id: process.env.PAYPAL_CLIENT_ID,AUbwtz7u48LmwTK4AD17t6DH_9sTARzl_WWSnvT2wTou_DpbakXYpDv3VxNKCPe2bzxS0BrfcQlOM9Ai
  client_secret: process.env.PAYPAL_CLIENT_SECRET,EMw0FTHmW__7kZBsHLwbd_rFvsME-vLk6WAz1eGrMBb94DkoTmiqgCkHw69VdeRZVhnLlR5CcnJYYlAp
// Crea una sessione di pagamento
app.post('/create-payment', (req, res) => {
  const create_payment_json = {
    intent: 'sale',
    payer: {
      payment_method: 'paypal',
    },
    redirect_urls: {
      return_url: 'http://localhost:5000/success',
      cancel_url: 'http://localhost:5000/cancel',
    },
    transactions: [
      {
        item_list: {
          items: [
            {
              name: 'Piano Mensile',
              sku: '001',
              price: '10.00',  // Rimuovi la virgola
              currency: 'USD',
              quantity: 1,
            },
          ],
        },
        amount: {
          currency: 'USD',
          total: '10.00',  // Rimuovi la virgola
        },
        description: 'Pagamento per il piano mensile di GhostGuard',
      },
    ],
  };

  // Crea il pagamento con PayPal
  paypal.payment.create(create_payment_json, (error, payment) => {
    if (error) {
      console.log(error);
      res.status(500).send('Errore nel pagamento');
    } else {
      for (let i = 0; i < payment.links.length; i++) {
        if (payment.links[i].rel === 'approval_url') {
          res.json({ approval_url: payment.links[i].href });
        }
      }
    }
  });
});

// Successo del pagamento
app.get('/success', (req, res) => {
  res.send('Pagamento riuscito!');
});

// Cancellazione del pagamento
app.get('/cancel', (req, res) => {
  res.send('Pagamento annullato.');
});

// Avvia il server
app.listen(5000, () => {
  console.log('Server in ascolto sulla porta 5000');
});
