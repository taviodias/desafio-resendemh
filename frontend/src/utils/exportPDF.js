import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const COLUNAS = [
  { header: 'Cliente', dataKey: 'nomeAssistido' },
  { header: 'Data', dataKey: 'dataAgendamento' },
  { header: 'Hora Início', dataKey: 'horaInicio' },
  { header: 'Hora Fim', dataKey: 'horaFim' },
  { header: 'Advogado', dataKey: 'responsavelAgendamento' },
];

const exportPDF = (atendimentos) => {
  const doc = new jsPDF({ orientation: 'landscape' });

  doc.setFontSize(14);
  doc.text('Relatório de Atendimentos', 14, 15);
  doc.setFontSize(9);
  doc.setTextColor(150);
  doc.text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, 14, 22);

  autoTable(doc, {
    columns: COLUNAS,
    body: atendimentos,
    startY: 28,
    styles: { fontSize: 8, cellPadding: 3 },
    headStyles: { fillColor: [59, 130, 246], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [245, 247, 250] },
    margin: { left: 14, right: 14 },
  });

  doc.save(`atendimentos_${new Date().toISOString().slice(0, 10)}.pdf`);
}

export default exportPDF;