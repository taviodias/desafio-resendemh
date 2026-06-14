import Papa from 'papaparse';

const COLUNAS = {
  nomeAssistido: 'Cliente',
  dataAgendamento: 'Data',
  horaInicio: 'Hora Início',
  horaFim: 'Hora Fim',
  responsavelAgendamento: 'Advogado',
};

const exportCSV = (atendimentos) => {
  const dados = atendimentos.map((a) =>
    Object.fromEntries(
      Object.entries(COLUNAS).map(([chave, label]) => [label, a[chave] ?? ''])
    )
  );

  const csv = Papa.unparse(dados);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `atendimentos_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();

  URL.revokeObjectURL(url)
}

export default exportCSV;