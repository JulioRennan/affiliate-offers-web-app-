import logo from '../../assets/logo.png';

export function Header() {
  return (
    <header className="bg-[#c05621] pt-8 pb-24 px-4 flex flex-col items-center gap-2">
      {/* Logo */}
      <img src={logo} alt="Achadinhos do Dia" className="h-12 object-contain mb-2" />

      {/* Title */}
      <p className="text-white font-['Roboto',sans-serif] font-bold text-xl tracking-[0.5px] text-center">
        🔥 até 70% OFF
      </p>

      {/* Subtitle */}
      <p className="text-white font-['Roboto',sans-serif] font-medium text-sm tracking-[0.5px] text-center opacity-90">
        Só as melhores ofertas, atualizadas diariamente
      </p>
    </header>
  );
}
