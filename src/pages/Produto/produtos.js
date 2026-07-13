import ProdutoForm from "../../components/ProdutoForm/ProdutoForm";
import ListaProdutos from "../../components/ListaProdutos/ListaProdutos";
import "./produtos.css";
import { useEffect, useState } from "react";

function Produtos() {

  const [produtos, setProdutos] = useState(() => {
    const dadosSalvos = localStorage.getItem("produtos");
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  });

  const [produtoEditando, setProdutoEditando] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "produtos",
      JSON.stringify(produtos)
    );
  }, [produtos]);

  function adicionarProduto(novoProduto) {
    setProdutos([...produtos, novoProduto]);
  }

  function removerProduto(id) {
    const novosProdutos = produtos.filter(
      (produto) => produto.id !== id
    );

    setProdutos(novosProdutos);
  }

  function iniciarEdicao(produto) {
    setProdutoEditando(produto);
  }

  function atualizarProduto(produtoAtualizado) {
    const listaAtualizada = produtos.map((produto) =>
      produto.id === produtoAtualizado.id
        ? produtoAtualizado
        : produto
    );

    setProdutos(listaAtualizada);
    setProdutoEditando(null);
  }

  function limparTudo() {
    setProdutos([]);
    localStorage.removeItem("produtos");
  }
  function criarCategorias(){
    window.location.href="/categorias"
  }
  return (
    <div className="App">

      <h1>Sistema de Produtos</h1>

      <button className="btn-limpar" onClick={limparTudo}>
        Limpar Tudo
      </button>
      <button className="btn-Criar Categorias" onClick={criarCategorias}>
        Categorias
      </button>

      <ProdutoForm
        
        onAdicionar={adicionarProduto}
        onAtualizar={atualizarProduto}
        produtoEditando={produtoEditando}
      />

      <ListaProdutos
        produtos={produtos}
        onRemover={removerProduto}
        onEditar={iniciarEdicao}
      />

    </div>
  );
}

export default Produtos;