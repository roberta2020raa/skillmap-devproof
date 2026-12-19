function AboutMe() {
  return (
    <section className="w-full bg-card border border-borda rounded-xl p-4 md:p-6">
      <h2 className="text-base font-semibold text-texto mb-4">1. Sobre você</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="nomeCompleto" className="text-sm font-medium text-texto">
            Nome completo
          </label>
          <input
            type="text"
            id="nomeCompleto"
            name="nomeCompleto"
            autoComplete="name"
            required={true}
            placeholder="Digite seu nome"
            className="w-full h-12 px-4 rounded-lg border border-borda bg-fundo text-texto focus:border-primaria focus:ring-2 focus:ring-primaria/30 placeholder:text-muted"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="nivelExperiencia" className="text-sm font-medium text-texto">
            Nível de experiência
          </label>
          <select
            id="nivelExperiencia"
            name="nivelExperiencia"
            required={true}
            className="w-full h-12 px-4 rounded-lg border border-borda bg-fundo text-texto focus:border-primaria focus:ring-2 focus:ring-primaria/30 "
          >
            <option value="">Selecione seu nível</option>
            <option value="estudante">Estudante</option>
            <option value="transicao">Em transição de carreira</option>
            <option value="estagiario">Estagiário</option>
            <option value="junior">Júnior</option>
            <option value="pleno">Pleno</option>
            <option value="senior">Sênior</option>
          </select>
        </div>
      </div>
    </section>
  );
}
export default AboutMe;
