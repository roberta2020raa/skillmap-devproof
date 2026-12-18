import logo from '../assets/skillmap-icon-184.png';

function Marca({ compacta = false }) {
  return (
    <div
      className={compacta ? 'flex items-center gap-2 text-xl' : 'flex items-center gap-4 text-2xl'}
    >
      <img src={logo} alt="" width="46" height="46" />
      <p className="font-extrabold">
        Skill <span className="text-primaria">Map</span>
      </p>
    </div>
  );
}

export default Marca;
