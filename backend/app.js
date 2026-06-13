import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

app.get('/', (req, res) => {
  res.json({'message': 'API rodando!'});
});

app.listen(PORT, () => {
  console.log(`Server rodando em http://localhost:${PORT}`);
});