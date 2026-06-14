import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import {atendimentosRouter} from './routes/atendimentos.js';

const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Rotas
app.use('/api/atendimentos', atendimentosRouter);

app.listen(PORT, () => {
  console.log(`Server rodando em http://localhost:${PORT}`);
});