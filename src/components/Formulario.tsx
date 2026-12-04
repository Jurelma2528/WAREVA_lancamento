"use client"
import {useState} from "react"



export default function Formulario() {

const [nome, setNome] = useState("")
const [telefone, setTelefone] = useState("")


function enviarParaEmail(e: any){
 
   e.preventDefault()

    if(!nome || !telefone){
      alert("Preencha o nome e o telefone")
      return
    }

   const Email = "fernandojurelma9@gmail.com"
   const assunto = "Nova inscrição - Lançamento WAREVA"
   const corpo = `Nome: ${nome}\nTelefone: ${telefone}`  
   window.location.href = `mailto:${Email}?subject=${encodeURIComponent(assunto)}
    &body=${encodeURIComponent(corpo)}`

}

  return (
    <section className="registration" id="inscricao">

      <div className="registration-content">

        <span className="registration-tag">
          FAÇA PARTE DESTA NOVA JORNADA
        </span>

        <h2>
          Participar no lançamento
          <span> da WAREVA.</span>
        </h2>

        <p>
          Preenche os teus dados e manifesta o teu
          interesse em participar no lançamento
          oficial da WAREVA Digital.
        </p>

        <form onSubmit={enviarParaEmail}>

          <div className="form-group">
            <label htmlFor="nome">
              Nome completo
            </label>

            <input
              type="text"
              id="nome"
              name="nome"
              onChange={(e)=>setNome(e.target.value)}
              placeholder="Digite o seu nome completo"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="telefone">
              Número de telefone
            </label>

            <input
              type="tel"
              id="telefone"
              name="telefone"
              onChange={(e)=>setTelefone(e.target.value)}
              placeholder=" 9XX XXX XXX"
              required
            />
          </div>

          <button type="submit" className="submit-button" >
            Confirmar participação
          </button>

        </form>

        <small>
          Evento online · Data 17/12/2026
        </small>

      </div>

    </section>
  );
}