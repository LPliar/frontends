
import api from "../../api";
import styles from "./Login.module.css";

function PageLogin() {

  function onLogin() {
    const email = document.getElementById("email").value
    const senha = document.getElementById("senha").value

    if (!email || !senha) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    api.post("/authenticate", { email, senha })
      .then((res) => {
       
        if (res.data.hash) {
          localStorage.setItem("token", res.data.hash);
          alert("Login realizado com sucesso!");
          window.location.href="/produtos"
        }
      })
  }

  return (
    <div className={styles.container}>
      <div className={styles.login}>
        { }
        <form className={styles.form}>
          <h1 className={styles.tela}>Tela de Login</h1>

          <input
            type="email"
            placeholder="E-mail"
            id="email"
            className={styles.input}


          />

          <input
            type="password"
            placeholder="Senha"
            className={styles.input}
            id="senha"

          />

          { }
          <button type="button" onClick={onLogin} className={styles.botao}>
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}

export default PageLogin;