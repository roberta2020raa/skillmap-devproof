import Marca from './Marca';

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="flex flex-col text-texto lg:flex-row items-center justify-between gap-4 text-center px-4 md:px-8 xl:px-20 py-6 ">
        <Marca compacta />
        <p className="text-auxiliar text-xs font-normal">
          SkillMap + DevProof · V0.1.0 · Aprenda. Construa. Comprove. Evolua.
        </p>
        <p className="text-auxiliar text-xs font-normal">Mockup com dados demonstrativos</p>
      </div>
    </footer>
  );
}
export default Footer;
