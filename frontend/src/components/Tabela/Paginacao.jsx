const Paginacao = ({ meta, irParaPagina }) => {
  const { page, totalPages, total, limit } = meta;

  const inicio = (page - 1) * limit + 1;
  const fim = Math.min(page * limit, total);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-3">
      <p className="text-sm text-gray-500">
        Exibindo <span className="font-medium">{inicio}–{fim}</span> de{' '}
        <span className="font-medium">{total}</span> registros
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => irParaPagina(1)}
          disabled={page === 1}
          className="px-3 py-1 text-sm rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
        >
          «
        </button>
        <button
          onClick={() => irParaPagina(page - 1)}
          disabled={page === 1}
          className="px-3 py-1 text-sm rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
        >
          Anterior
        </button>
        <span className="text-sm text-gray-600">
          Página <span className="font-medium">{page}</span> de{' '}
          <span className="font-medium">{totalPages}</span>
        </span>
        <button
          onClick={() => irParaPagina(page + 1)}
          disabled={page === totalPages}
          className="px-3 py-1 text-sm rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
        >
          Próxima
        </button>
        <button
          onClick={() => irParaPagina(totalPages)}
          disabled={page === totalPages}
          className="px-3 py-1 text-sm rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
        >
          »
        </button>
      </div>
    </div>
  );
}

export default Paginacao;