import { Suspense, use } from 'react';
import KPICard from '../KPICard/KPICard';
import KPICardSkeleton from '../KPICard/KPICardSkeleton';
import { getMetricas } from '../../services/api';


const metricasPromise = getMetricas();

const CardsKPI = () => {
  const { data } = use(metricasPromise)
  const m = data.data

  const total = m.total ?? 0
  const realizados = m.realizados ?? 0
  const naoRealizados = m.naoRealizados ?? 0

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <KPICard
        titulo="Total de Atendimentos"
        valor={total}
        descricao="Todos os agendamentos registrados"
        cor="blue"
      />
      <KPICard
        titulo="Atendimentos Realizados"
        valor={realizados}
        descricao={`${((realizados / total) * 100).toFixed(1)}% do total`}
        cor="green"
      />
      <KPICard
        titulo="Não Realizados"
        valor={naoRealizados}
        descricao={`${((naoRealizados / total) * 100).toFixed(1)}% do total`}
        cor="red"
      />
    </div>
  )
}

const SkeletonKPI = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    <KPICardSkeleton />
    <KPICardSkeleton />
    <KPICardSkeleton />
  </div>
)

const SecaoKPI = () => {
  return (
    <Suspense fallback={<SkeletonKPI />}>
      <CardsKPI />
    </Suspense>
  )
}

export default SecaoKPI