const COLOR_ADOPCION = {
  Disponible: "bg-emerald-100 text-emerald-700",
  Reservado: "bg-amber-100 text-amber-700",
  Adoptado: "bg-gray-200 text-gray-600",
};

const COLOR_SALUD = {
  Sano: "bg-blue-100 text-blue-700",
  "En tratamiento": "bg-red-100 text-red-700",
  Vacunado: "bg-teal-100 text-teal-700",
};

export default function DogCard({ perro, onEditar, onEliminar }) {
  const enTratamiento = perro.estadoSalud === "En tratamiento";

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5 flex flex-col gap-3">
      {enTratamiento && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-600">
          <span>Requiere cuidados especiales</span>
        </div>
      )}

      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-base font-semibold text-gray-800">{perro.nombre}</h3>
          <p className="text-sm text-gray-500">{perro.raza}</p>
        </div>
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${COLOR_ADOPCION[perro.estadoAdopcion]}`}
        >
          {perro.estadoAdopcion}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
        <p>
          <span className="text-gray-400">Edad:</span> {perro.edad} años
        </p>
        <p>
          <span className="text-gray-400">Peso:</span> {perro.peso} kg
        </p>
      </div>

      <span
        className={`w-fit text-xs font-medium px-2 py-1 rounded-full ${COLOR_SALUD[perro.estadoSalud]}`}
      >
        {perro.estadoSalud}
      </span>

      <div className="flex gap-2 pt-2 border-t border-gray-100 mt-1">
        <button
          onClick={() => onEditar(perro)}
          className="flex-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Editar
        </button>
        <button
          onClick={() => onEliminar(perro.id)}
          className="flex-1 rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
