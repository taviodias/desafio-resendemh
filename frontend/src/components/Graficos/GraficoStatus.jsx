import { Suspense, use } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import GraficoSkeleton from './GraficoSkeleton';
import { getMetricas } from '../../services/api';

const CORES = ['#22c55e', '#ef4444'];

const metricasPromise = getMetricas();

const Grafico = () => {
  const { data } = use(metricasPromise);
  const status = data.data.porStatus ?? {};
  console.log('Métricas de status:', status);

  const dadosGrafico = Object.entries(status)
    .map(([status, total]) => ({
      name: status,
      value: total,
    }));

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-base font-semibold text-gray-700 mb-4">
        Distribuição por Status
      </h2>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={dadosGrafico}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={90}
            label={({ name, percent }) =>
              `${name} (${(percent * 100).toFixed(0)}%)`
            }
          >
            {dadosGrafico.map((_, index) => (
              <Cell key={index} fill={CORES[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

const GraficoStatus = () => (
  <Suspense fallback={<GraficoSkeleton />}>
    <Grafico />
  </Suspense>
)

export default GraficoStatus;