import { useState } from 'react';
import { getTodosAtendimentos } from '../../services/api';
import exportCSV from '../../utils/exportCSV';
import exportPDF from '../../utils/exportPDF';

const BotoesExportacao = ({ filtros }) => {
  const [loadingCSV, setLoadingCSV] = useState(false);
  const [loadingPDF, setLoadingPDF] = useState(false);

  const buscarTodos = async () => {
    const { busca } = filtros;
    const { data } = await getTodosAtendimentos({ busca });
    return data.data;
  }

  const handleCSV = async () => {
    setLoadingCSV(true);
    try {
      const todos = await buscarTodos();
      exportCSV(todos);
    } catch {
      alert('Erro ao exportar CSV.');
    } finally {
      setLoadingCSV(false);
    }
  }

  const handlePDF = async () => {
    setLoadingPDF(true);
    try {
      const todos = await buscarTodos();
      exportPDF(todos);
    } catch {
      alert('Erro ao exportar PDF.');
    } finally {
      setLoadingPDF(false);
    }
  }

  return (
    <div className="flex gap-2 items-center mb-4">
      <span className="text-sm text-gray-500">Exportar:</span>
      <button
        onClick={handleCSV}
        disabled={loadingCSV}
        className="flex cursor-pointer items-center gap-2 px-4 py-2 text-sm rounded-lg border border-green-500 text-green-600 hover:bg-green-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        {loadingCSV ? 'Exportando...' : 'CSV'}
      </button>
      <button
        onClick={handlePDF}
        disabled={loadingPDF}
        className="flex cursor-pointer items-center gap-2 px-4 py-2 text-sm rounded-lg border border-red-400 text-red-500 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        {loadingPDF ? 'Exportando...' : 'PDF'}
      </button>
    </div>
  );
}

export default BotoesExportacao;