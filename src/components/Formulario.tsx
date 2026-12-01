export default function Formulario() {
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

        <form>

          <div className="form-group">
            <label htmlFor="nome">
              Nome completo
            </label>

            <input
              type="text"
              id="nome"
              name="nome"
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