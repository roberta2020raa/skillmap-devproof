function Badge({ children }) {
  return (
    <span className="bg-secundaria/15 rounded-full px-4 md:px-6 py-2 md:py-3 text-xs md:text-sm font-semibold text-area-clara-texto inline-block">
      {children}
    </span>
  );
}
export default Badge;
