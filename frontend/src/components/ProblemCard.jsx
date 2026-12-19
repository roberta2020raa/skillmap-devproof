function ProblemCard({ Icon, titulo, descricao }) {
  return (
    <article className="bg-card border-borda border rounded-xl p-4 md:p-6 h-auto">
      {Icon && (
        <div className=" w-12 h-12 text-secundaria bg-secundaria/15 rounded-lg flex items-center justify-center mb-4">
          <Icon aria-hidden="true" />
        </div>
      )}
      <h3 className="text-base md:text-lg font-extrabold text-texto leading-tight">{titulo}</h3>
      <p className="text-sm md:text-base font-normal text-muted mt-2 leading-relaxed">
        {descricao}
      </p>
    </article>
  );
}
export default ProblemCard;
