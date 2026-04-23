import {  useEffect, useState } from 'react'
import styles from './Desafio.module.css'


export default function Desafio() {
  const [senha, setSenha] = useState("")
  const [tentativas, setTentativas] = useState(0)
  const [bloqueado, setBloqueado] = useState(false)

  // 1. Efeito de Inicialização
  useEffect(() => {
    alert("Sistema inicializando: Aguardando credenciais...")
  }, [])


    useEffect(() => {
    if (senha === "ADMIN123") {
      alert("Acesso concedido!")
    }
    }, [senha]) 


      function validarAcesso() {
    if (senha !== "ADMIN123") {
      setTentativas((prev) => prev + 1);
    }
  }


  useEffect(() => {
    if (tentativas === 3) {
      alert("Sistema bloqueado: Tentativas exessivas!")
      setBloqueado((prev) => !prev);
    }
    }, [tentativas])


  return (
    <div className={styles.corpo}>
      <div className={styles.terminal}>
        <h1 className={styles.titulo}>SECURITY LOGIN</h1>
        
        <p className={styles.status}>
          Tentativas de erro: <span className={styles.erro}>{tentativas} / 3</span>
        </p>

        <input 
          type="password" 
          placeholder="Digite a senha de acesso..."
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          disabled={bloqueado}
          className={styles.inputSenha}
        />

        <button 
          onClick={validarAcesso} 
          disabled={bloqueado}
          className={styles.botao}
        >
          {bloqueado ? "SISTEMA TRAVADO" : "TENTAR ACESSO"}
        </button>

        {bloqueado && (
          <p className={styles.aviso}>Contate o administrador do sistema.</p>
        )}
      </div>
    </div>
  )
}