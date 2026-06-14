import dadosBrutos from '../data/atendimentos.json';
import { mapearAtendimento } from './mapearatendimento.js';

const atendimentos = dadosBrutos.map(mapearAtendimento);

export const listarAtendimentos = (req, res) => {
  try {
    const { busca, status, tipo, page = 1, limit = 10 } = req.query;

    let resultado = [...atendimentos];

    if (busca) {
      const termo = busca.toLowerCase();
      resultado = resultado.filter(
        (a) =>
          a.nomeAssistido.toLowerCase().includes(termo) ||
          a.responsavelAgendamento.toLowerCase().includes(termo) ||
          (a.organizacao && a.organizacao.toLowerCase().includes(termo))
      );
    }

    if (status) {
      resultado = resultado.filter(
        (a) => a.status.toLowerCase() === status.toLowerCase()
      );
    }

    if (tipo) {
      resultado = resultado.filter(
        (a) => a.tipo.toLowerCase() === tipo.toLowerCase()
      );
    }

    const total = resultado.length;
    const totalPages = Math.ceil(total / Number(limit));
    const inicio = (Number(page) - 1) * Number(limit);
    const data = resultado.slice(inicio, inicio + Number(limit));

    res.json({
      success: true,
      data,
      meta: { total, page: Number(page), limit: Number(limit), totalPages },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erro interno do servidor' });
  }
};

export const getMetricas = (req, res) => {
  try {
    const total = atendimentos.length;

    const realizados = atendimentos.filter((a) => a.agendamentoRealizado === 'Sim').length;
    const naoRealizados = atendimentos.filter((a) => a.agendamentoRealizado === 'Não').length;

    // Distribuição por status para gráfico de pizza/barras
    const porStatus = atendimentos.reduce((acc, a) => {
      acc[a.status] = (acc[a.status] || 0) + 1;
      return acc;
    }, {});

    // Distribuição por tipo (Online, Presencial, etc.)
    const porTipo = atendimentos.reduce((acc, a) => {
      acc[a.tipo] = (acc[a.tipo] || 0) + 1;
      return acc;
    }, {});

    // Evolução mensal para gráfico de linha
    const porMes = atendimentos.reduce((acc, a) => {
      const mes = a.data.substring(0, 7); // "YYYY-MM"
      acc[mes] = (acc[mes] || 0) + 1;
      return acc;
    }, {});

    res.json({
      success: true,
      data: { total, realizados, naoRealizados, porStatus, porTipo, porMes },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Erro interno do servidor' });
  }
};