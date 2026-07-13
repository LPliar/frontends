import './ListaProdutos.css';

function ListaProdutos({ produtos, onRemover, onEditar }) {

  const produtosOrdenados = [...produtos].sort((a, b) =>
    a.nome.localeCompare(b.nome)
  );

  return (
    <div className="grid-produtos">
      {produtosOrdenados.map((produto) => (
        <div className="card-produto" key={produto.id}>

          <div className="info-produto">
            <h3>{produto.nome}</h3>
            <p>Preço: R$ {produto.preco}</p>
            <p>Quantidade: {produto.quantidade}</p>
            <p>Categoria: {produto.categoria}</p>
          </div>

          <div className="acoes-produto">
            <button
              className="btn-editar"
              onClick={() => onEditar(produto)}
            >
              Editar
            </button>

            <button
              className="btn-excluir"
              onClick={() => onRemover(produto.id)}
            >
              Excluir
            </button>
          </div>

        </div>
      ))}
    </div>
  );
}

export default ListaProdutos;