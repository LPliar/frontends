import { useNavigate } from "react-router-dom";
import api from "../../api";
import styles from "./Register.module.css"
import { useState } from "react";
function Register() {

  const OnRegister = () => {
    const nome = document.getElementById("nome").value
    const email = document.getElementById("email").value
    const senha = document.getElementById("senha").value
    const confirmarSenha = document.getElementById("confirmarSenha").value
    if (senha !== confirmarSenha) {
      alert("As senhas não coincidem");
      return;
    }

    api.post("/user", {
      nome,
      email,
      senha,
      confirmarSenha
    }).then((res) => {
      alert("Usuario cadastrado")
      window.location.href="/login"
    })

  }


  return (
    <div className={styles.container}>
      <div className={styles.register}>
        <form className={styles.form}>
          <h1 className={styles.tela}>Tela de Cadastro</h1>

          <input
            type="text"
            id="nome"
            placeholder="Nome"
            className={styles.input}


          />

          <input
            type="email"
            id="email"
            placeholder="E-mail"
            className={styles.input}


          />

          <input
            type="password"
            id="senha"
            placeholder="Senha"
            className={styles.input}


          />

          <input
            type="password"
            id="confirmarSenha"
            placeholder="Confirmar Senha"
            className={styles.input}


          />

          <button type="button" onClick={OnRegister} className={styles.botao}>
            Cadastrar
          </button>
        </form>
      </div>
    </div>
  );
}








export default Register;