import useAtendimentos from '../../hooks/useAtendimentos';
import Filtros from './Filtros';
import Paginacao from './Paginacao';
import TabelaSkeleton from './TabelaSkeleton';
import BotoesExportacao from './BotoesExportacao';

const TabelaAtendimentos = () => {
  const { atendimentos, meta, loading, error, filtros, atualizarFiltro, irParaPagina } =
    useAtendimentos();

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-6 mt-6">
        {error}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6 mt-6">
      <h2 className="text-base font-semibold text-gray-700 mb-4">
        Agendamentos
      </h2>
      <BotoesExportacao filtros={filtros} />
      <Filtros filtros={filtros} atualizarFiltro={atualizarFiltro} />

      {loading ? (
        <TabelaSkeleton />
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 text-xs uppercase">
                  <th className="pb-3 pr-4">Cliente</th>
                  <th className="pb-3 pr-4">Data</th>
                  <th className="pb-3 pr-4">Horário</th>
                  <th className="pb-3 pr-4">Advogado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {atendimentos.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-400">
                      Nenhum atendimento encontrado.
                    </td>
                  </tr>
                ) : (
                  atendimentos.map((a) => (
                    <tr key={a.codAgendamento} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 pr-4 font-medium text-gray-800">{a.nomeAssistido}</td>
                      <td className="py-3 pr-4 text-gray-600">{new Date(a.dataAgendamento).toLocaleDateString()}</td>
                      <td className="py-3 pr-4 text-gray-600">{a.horaInicio} – {a.horaFim}</td>
                      <td className="py-3 pr-4 text-gray-600">{a.responsavelAgendamento}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <Paginacao meta={meta} irParaPagina={irParaPagina} />
        </>
      )}
    </div>
  );
}

export default TabelaAtendimentos;