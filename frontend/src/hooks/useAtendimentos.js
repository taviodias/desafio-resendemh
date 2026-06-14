import { useState, useEffect, useCallback, useRef } from 'react';
import { getAtendimentos } from '../services/api';

const useAtendimentos = () => {
  const [atendimentos, setAtendimentos] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 10, totalPages: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [filtros, setFiltros] = useState({
    busca: '',
    page: 1,
    limit: 10,
  });

  const debounceRef = useRef(null);

  const buscar = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getAtendimentos(filtros);
      setAtendimentos(data.data);
      setMeta(data.meta);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError('Erro ao carregar atendimentos. Verifique se o servidor está rodando.');
    } finally {
      setLoading(false);
    }
  }, [filtros]);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      buscar(filtros);
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [buscar, filtros]);

  const atualizarFiltro = (novosFiltros) => {
    setFiltros((prev) => ({ ...prev, ...novosFiltros, page: 1 }));
  };

  const irParaPagina = (page) => {
    setFiltros((prev) => ({ ...prev, page }));
  };

  return {
    atendimentos,
    meta,
    loading,
    error,
    filtros,
    atualizarFiltro,
    irParaPagina,
  };
};

export default useAtendimentos;