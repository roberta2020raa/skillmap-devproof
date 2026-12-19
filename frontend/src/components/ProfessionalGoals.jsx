function ProfessionalGoals() {
  return (
    <section className="w-full bg-card border border-borda rounded-xl p-4 md:p-6">
      <h2 className="text-base font-semibold text-texto mb-4">
        2. Objetivo e tecnologias de interesse
      </h2>
      <div className="flex flex-col gap-2">
        <label htmlFor="objetivoProfissional" className="text-sm font-medium text-texto">
          Objetivo profissional
        </label>
        <textarea
          id="objetivoProfissional"
          aria-describedby="objetivoDescricao"
          name="objetivoProfissional"
          required={true}
          rows={4}
          placeholder="Quero me tornar uma desenvolvedora Full Stack com React, TypeScript, Node.js e PostgreSQL."
          className="w-full px-4 py-3 rounded-lg border border-borda bg-fundo text-texto text-sm placeholder:text-muted focus:border-primaria focus:ring-2 focus:ring-primaria/30 resize-y"
        />
        <p id="objetivoDescricao" className="text-xs text-muted">
          O SkillMap Agent usa essa descrição para priorizar competências fundamentais e
          complementares.
        </p>
      </div>
      <div>
        <p>Tecnologias de interesse</p>
      </div>
    </section>
  );
}
export default ProfessionalGoals;
