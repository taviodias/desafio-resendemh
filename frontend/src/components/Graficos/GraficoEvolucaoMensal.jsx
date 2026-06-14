import { Suspense, use } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import GraficoSkeleton from './GraficoSkeleton';
import { getMetricas } from '../../services/api';

const metricasPromise = getMetricas();

const MESES = {
  '1': 'Janeiro', '2': 'Fevereiro', '3': 'Março', '4': 'Abril',
  '5': 'Maio', '6': 'Junho', '7': 'Julho', '8': 'Agosto',
  '9': 'Setembro', '10': 'Outubro', '11': 'Novembro', '12': 'Dezembro',
};

const Grafico = () => {
  const { data } = use(metricasPromise)
  const porMes = data.data.porMes ?? {}

  const dadosGrafico = Object.entries(porMes)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([mes, total]) => {
      return { mes: `${MESES[mes]}`, total }
    })

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-base font-semibold text-gray-700 mb-4">
        Evolução Mensal de Atendimentos
      </h2>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={dadosGrafico} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="mes"
            tick={{ fontSize: 11 }}
            interval="preserveStartEnd"
          />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="total"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

const GraficoEvolucaoMensal = () => (
  <Suspense fallback={<GraficoSkeleton />}>
    <Grafico />
  </Suspense>
);

export default GraficoEvolucaoMensal;