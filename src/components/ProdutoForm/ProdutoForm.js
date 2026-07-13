import "./ProdutoForm.css";
import { useEffect, useState, createElement } from "react";

function ProdutoForm({ onAdicionar, onAtualizar, produtoEditando }) {
    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState("");
    const [quantidade, setQuantidade] = useState("");
    const [categoria, setCategoria] = useState("");
    
    const [listaCategorias, setListaCategorias] = useState([]);

    useEffect(() => {
        const categoriasDoBanco = JSON.parse(localStorage.getItem("categorias")) || [];
        setListaCategorias(categoriasDoBanco);

        if (produtoEditando) {
            setNome(produtoEditando.nome);
            setPreco(produtoEditando.preco);
            setQuantidade(produtoEditando.quantidade);
            setCategoria(produtoEditando.categoria);
        }
    }, [produtoEditando]);

    function handleSubmit(e) {
        e.preventDefault();

        if (
            nome.trim() === "" ||
            categoria.trim() === "" ||
            preco === "" ||
            quantidade === ""
        ) {
            alert("Preencha todos os campos!");
            return;
        }

        const produto = {
            id: produtoEditando ? produtoEditando.id : Date.now(),
            nome,
            preco: Number(preco),
            quantidade: Number(quantidade),
            categoria
        };

        if (produtoEditando) {
            onAtualizar(produto);
        } else {
            onAdicionar(produto);
        }

        setNome("");
        setPreco("");
        setQuantidade("");
        setCategoria("");
    }

    const opcoesSelect = [
        createElement("option", { key: "default", value: "" }, "Selecione a categoria"),
        ...listaCategorias.map((cat, index) => 
            createElement("option", { key: index, value: cat }, cat)
        )
    ];

    return createElement(
        "form",
        { onSubmit: handleSubmit },

        createElement("input", {
            type: "text",
            placeholder: "Nome",
            value: nome,
            onChange: (e) => setNome(e.target.value)
        }),

        createElement(
            "select",
            {
                value: categoria,
                onChange: (e) => setCategoria(e.target.value)
            },
            opcoesSelect
        ),

        createElement("input", {
            type: "number",
            placeholder: "Preço",
            value: preco,
            onChange: (e) => setPreco(e.target.value)
        }),

        createElement("input", {
            type: "number",
            placeholder: "Quantidade",
            value: quantidade,
            onChange: (e) => setQuantidade(e.target.value)
        }),

        createElement(
            "button",
            {
                type: "submit",
                disabled: !nome || !categoria || !preco || !quantidade
            },
            produtoEditando ? "Atualizar" : "Adicionar"
        )
    );
}

export default ProdutoForm;