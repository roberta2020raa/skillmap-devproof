function ProblemCard({ Icon, titulo, descricao }) {
  return (
    <article className="bg-white border border-gray-200 rounded-xl p-4 md:p-6 h-auto">
      {Icon && (
        <div className=" w-12 h-12 text-secundaria bg-secundaria/15 rounded-lg flex items-center justify-center mb-4">
          <Icon aria-hidden="true" />
        </div>
      )}
      <h3 className="text-base md:text-lg font-extrabold text-black leading-tight">{titulo}</h3>
      <p className="text-sm md:text-base font-normal text-muted mt-2 leading-relaxed">
        {descricao}
      </p>
    </article>
  );
}
export default ProblemCard;
