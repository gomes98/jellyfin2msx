const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const { refreshContent } = require('./src/sync');

const app = express();
const PORT = process.env.PORT || 3000;

// cria a pasta se não existir
if(require('fs').existsSync('./msx') === false) require('fs').mkdirSync('./msx');
if(require('fs').existsSync('./.env') === false) require('fs').copyFileSync('./.env.example', './.env');


// Habilita CORS
app.use(cors());

// Serve arquivos estáticos da pasta 'public'
app.use('/msx', express.static(path.join(__dirname, 'msx')));

app.use('/refresh', async (req, res) => {
  try {
    await refreshContent();
    res.send('Conteúdo atualizado com sucesso!');
  } catch (error) {
    console.error('Erro ao atualizar conteúdo:', error);
    res.status(500).send(error);
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://${getLocalIp()}:${PORT}`);
  console.log(`Para atualizar o conteudo http://${getLocalIp()}:${PORT}/refresh`);
  process.env.MSX_IMAGE_BASE_URL = `http://${getLocalIp()}:${PORT}`;
});

function getLocalIp() {
    const interfaces = require('os').networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}