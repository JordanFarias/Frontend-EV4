export default function SearchBar({ valor, onChange }) {
  return (
    <div className="w-full">
      <input
        type="text"
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar por nombre o raza..."
        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 bg-white"
      />
    </div>
  );
}
