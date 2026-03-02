import { useEffect, useState } from "react";
import { api } from "../../Services/api";
// import { toast } from "sonner";


// ... mantenha os imports anteriores e adicione:
import { Fornecedores } from "./Fornecedores/";

export function Fornecedores() {
  const [fornecedores, setFornecedores] = useState([]);

  const carregarFornecedores = () => {
    api.get("/Fornecedores").then((res) => setFornecedores(res.data));
  };

  useEffect(() => {
    carregarFornecedores();
  }, []);

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-extrabold text-green-800 mb-6 italic">
        AGROVIDA - Gestão
      </h1>

      {/* Aqui o Jadean insere os dados e o sistema atualiza a lista sozinha */}
      <Fornecedores aoSalvar={carregarFornecedores} />

      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        Fornecedores Atendidos
      </h2>
      <div className="space-y-4">
        {Fornecedores.map((Fornecedores) => (
          <div
            key={Fornecedores.id}
            className="p-4 border-l-4 border-green-500 rounded shadow bg-white"
          >
            <p className="font-bold uppercase">{Fornecedores.nome}</p>
            <p className="text-gray-500 italic text-sm">{Fornecedores.endereço}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
