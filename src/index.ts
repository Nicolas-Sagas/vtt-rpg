import express from 'express';
import cors from 'cors';
import { AuthController } from './controllers/auth.controller';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
const PORT = 3333;

// Configurações básicas
app.use(cors({
  origin: ['http://localhost:3000', 'http://26.108.133.249'], // Só aceita requisições deste endereço
  credentials: true // Permite o envio de cookies/tokens no futuro
}));
app.use(express.json()); // Permite ler JSON no Body

// Instancia o Controller
const authController = new AuthController();

// --- ROTAS ---

// Rota de Teste (só para ver se está vivo)
app.get('/', (req, res) => {
  res.send('🐉 VTT RPG API está rodando!');
});

// Rotas de Auth
// Quando alguém mandar POST para /register, chama a função register
app.post('/register', (req, res) => authController.register(req, res));
app.get('/confirm-email', (req, res) => authController.verifyEmail(req, res));
app.post('/login', (req, res) => authController.login(req, res));

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`🔥 Servidor rodando em http://localhost:${PORT}`);
});

// O Garçom das Condições
app.get('/condicoes', async (req, res) => {
  try {
    const condicoes = await prisma.condicao.findMany({
      orderBy: { custoPM: 'asc' } // Já manda ordenado por custo
    });
    res.json(condicoes);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar condições' });
  }
});