import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Clientes } from './Pages/Clientes';
import { Produtos } from './Pages/Produtos/';
import { Toaster } from 'sonner';
import { Vendas } from './Pages/Vendas';
import { Fornecedores } from './Pages/Fornecedor/Fornecedores';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster richColors />
      <nav className="bg-green-800 p-4 text-white flex gap-4">
        <Link to="/" className="hover:text-green-200 transition-colors hover:underline">Clientes</Link>
        <Link to="/produtos" className="hover:text-green-200 transition-colors hover:underline">Produtos/Estoque</Link>
        <Link to="/vendas" className="hover:text-green-200 transition-colors hover:underline">Vendas/Financeiro</Link>
        <Link to="/fornecedores" className="hover:text-green-200 transition-colors hover:underline">Fornecedor</Link>
        
      </nav>

      <Routes>
        <Route path="/" element={<Clientes />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/vendas" element={<Vendas />} />
        <Route path="/fornecedor" element={<Fornecedores />} />
      </Routes>
    </BrowserRouter>
  );
}