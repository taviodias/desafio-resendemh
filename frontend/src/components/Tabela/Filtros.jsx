const Filtros = ({ filtros, atualizarFiltro }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-4">
      <input
        type="text"
        placeholder="Buscar por cliente, advogado ou organização..."
        value={filtros.busca}
        onChange={(e) => atualizarFiltro({ busca: e.target.value })}
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  )
}

export default Filtros;