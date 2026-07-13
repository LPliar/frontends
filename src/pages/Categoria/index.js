import React, { useState } from "react";
import "./categorias.css";

function Categorias() {
   const [novaCategoria, setNovaCategoria] = useState("");  
  function criarCategorias() {

   
    if (novaCategoria === "") {
      alert("Digite uma categoria");
      return;
    }

    let categorias = localStorage.getItem("categorias");

    if (categorias) {
      categorias = JSON.parse(categorias);
    } else {
      categorias = [];
    }

    categorias.push(novaCategoria);

    localStorage.setItem(
      "categorias",
      JSON.stringify(categorias)
    );

    alert("Categoria criada!");

    setNovaCategoria("");
  }

  function Voltar() {
    window.location.href = "/produtos";
  }
  return (
    <div className="App">
      <h1>Criar Categorias</h1>

      <input
        type="text"
        id="categoria"
        placeholder="Escreva o nome da Categoria"
        className="input"
        value={novaCategoria}
        onChange={(e) => setNovaCategoria(e.target.value)}
      />

      <button className="Criar" onClick={criarCategorias}>
        Criar Categoria
      </button>
      <button className="Voltar" onClick={Voltar}>
        Voltar
      </button>
    </div>
  );
}

export default Categorias;