import SecaoKPI from "./components/Dashboard/SecaoKPI";
import GraficoStatus from "./components/Graficos/GraficoStatus";
import GraficoEvolucaoMensal from "./components/Graficos/GraficoEvolucaoMensal";
import TabelaAtendimentos from './components/Tabela/TabelaAtendimentos';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold text-gray-800">Painel Jurídico</h1>
      <SecaoKPI />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
        <GraficoStatus />
        <GraficoEvolucaoMensal />
      </div>
      <TabelaAtendimentos />
    </div>
  )
}

export default App;