const KPICard = ({ titulo, valor, descricao, cor = 'blue' }) => {
  const cores = {
    blue:   { bg: 'bg-blue-50',   texto: 'text-blue-600',   borda: 'border-blue-200' },
    green:  { bg: 'bg-green-50',  texto: 'text-green-600',  borda: 'border-green-200' },
    red:    { bg: 'bg-red-50',    texto: 'text-red-600',    borda: 'border-red-200' },
    purple: { bg: 'bg-purple-50', texto: 'text-purple-600', borda: 'border-purple-200' },
  }

  const estilo = cores[cor] ?? cores.blue

  return (
    <div className={`bg-white rounded-2xl shadow border ${estilo.borda} p-6`}>
      <p className="text-sm text-gray-500 font-bold mb-1">{titulo}</p>
      <p className={`text-3xl font-bold ${estilo.texto}`}>{valor}</p>
      {descricao && (
        <p className="text-xs text-gray-400 mt-2">{descricao}</p>
      )}
    </div>
  )
}

export default KPICard;