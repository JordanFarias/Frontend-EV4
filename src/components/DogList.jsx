import DogCard from "./DogCard";

export default function DogList({ perros, onEditar, onEliminar }) {
  if (perros.length === 0) {
    return (
      <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-10 text-center text-gray-400 text-sm">
        No hay perros registrados que coincidan con la busqueda.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {perros.map((perro) => (
        <DogCard key={perro.id} perro={perro} onEditar={onEditar} onEliminar={onEliminar} />
      ))}
    </div>
  );
}
