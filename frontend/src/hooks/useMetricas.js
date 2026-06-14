import { useState, useEffect } from 'react';
import { getMetricas } from '../services/api';

const useMetricas = () => {
  const [metricas, setMetricas] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const buscar = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await getMetricas();
        setMetricas(data.data);
      // eslint-disable-next-line no-unused-vars
      } catch (err) {
        setError('Erro ao carregar métricas.');
      } finally {
        setLoading(false);
      }
    };

    buscar();
  }, []);

  return { metricas, loading, error };
};

export default useMetricas;