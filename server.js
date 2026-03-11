const express = require('express');
const app = express();
const port = 3000; // Usa la porta 3000

// Una semplice route di esempio
app.get('/', (req, res) => {
  res.send('Ciao, il server è in esecuzione!');
});

// Avvia il server
app.listen(port, () => {
  console.log(`Server in ascolto sulla porta ${port}`);
});
