import logo from "../assets/am-logo-color.png";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm border-b fixed top-0 left-0 z-50">

      {/* FULL WIDTH */}
      <div className="relative w-full h-20 flex items-center">

        {/*  LOGO ESQUERDA (CORRIGIDO) */}
        <div className="pl-4">
          <img
            src={logo}
            alt="ArcelorMittal"
            className="h-14 md:h-16 object-contain"
          />
        </div>

        {/*  TÍTULO CENTRAL */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-900">
            News Automation
          </h1>
        </div>

      </div>

    </header>
  );
}
