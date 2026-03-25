interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="bg-white border border-[#e7e0ec] rounded-[28px] h-14 flex items-center px-1 pr-4 w-full">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Procurar produto"
        className="flex-1 h-full px-5 bg-transparent text-[#1a1a1a] text-base placeholder-[#49454f] outline-none tracking-[0.5px] font-['Roboto',sans-serif]"
      />
      {value ? (
        <button
          onClick={() => onChange('')}
          className="text-[#49454f] hover:text-[#1a1a1a] transition-colors shrink-0"
          aria-label="Limpar busca"
        >
          <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        </button>
      ) : (
        <div className="shrink-0 text-[#49454f]">
          <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
        </div>
      )}
    </div>
  );
}
