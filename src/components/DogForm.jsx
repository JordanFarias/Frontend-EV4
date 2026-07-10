import { useState, useEffect } from "react";
import { ESTADOS_SALUD, ESTADOS_ADOPCION, PERRO_VACIO } from "../constants";

export default function DogForm({ onGuardar, perroEditando, onCancelarEdicion }) {
  const [form, setForm] = useState(PERRO_VACIO);
  const [errores, setErrores] = useState({});

  // Si nos pasan un perro para editar, precargamos el formulario
  useEffect(() => {
    if (perroEditando) {
      setForm(perroEditando);
      setErrores({});
    } else {
      setForm(PERRO_VACIO);
    }
  }, [perroEditando]);

  const REGEX_SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]*$/;
  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "raza") {
      if (!REGEX_SOLO_LETRAS.test(value)) return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validar() {
    const nuevosErrores = {};

    if (!form.nombre.trim()) nuevosErrores.nombre = "El nombre es obligatorio.";
    if (!form.raza.trim()) {
      nuevosErrores.raza = "La raza es obligatoria.";
    } else if (!REGEX_SOLO_LETRAS.test(form.raza)) {
      nuevosErrores.raza = "La raza solo puede contener letras.";
    }

    if (form.edad === "" || form.edad === null) {
      nuevosErrores.edad = "La edad es obligatoria.";
    } else if (Number(form.edad) <= 0) {
      nuevosErrores.edad = "La edad debe ser mayor que 0.";
    }

    if (form.peso === "" || form.peso === null) {
      nuevosErrores.peso = "El peso es obligatorio.";
    } else if (Number(form.peso) <= 0) {
      nuevosErrores.peso = "El peso debe ser mayor que 0.";
    }

    if (!form.estadoSalud) nuevosErrores.estadoSalud = "El estado de salud es obligatorio.";
    if (!form.estadoAdopcion) nuevosErrores.estadoAdopcion = "El estado de adopción es obligatorio.";

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validar()) return;

    onGuardar({
      ...form,
      edad: Number(form.edad),
      peso: Number(form.peso),
      id: perroEditando ? perroEditando.id : crypto.randomUUID(),
    });

    setForm(PERRO_VACIO);
    setErrores({});
  }

  function handleCancelar() {
    setForm(PERRO_VACIO);
    setErrores({});
    onCancelarEdicion();
  }

  const inputClase =
    "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500";
  const labelClase = "block text-sm font-medium text-gray-600 mb-1";
  const errorClase = "text-xs text-red-500 mt-1";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 space-y-4"
    >
      <h2 className="text-lg font-semibold text-teal-800">
        {perroEditando ? "Editar perro" : "Registrar nuevo perro"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClase}>Nombre</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            className={inputClase}
            placeholder="Ej: Rocky"
          />
          {errores.nombre && <p className={errorClase}>{errores.nombre}</p>}
        </div>

        <div>
          <label className={labelClase}>Raza</label>
          <input
            type="text"
            name="raza"
            value={form.raza}
            onChange={handleChange}
            className={inputClase}
            placeholder="Ej: Labrador"
          />
          {errores.raza && <p className={errorClase}>{errores.raza}</p>}
        </div>

        <div>
          <label className={labelClase}>Edad (años)</label>
          <input
            type="number"
            name="edad"
            value={form.edad}
            onChange={handleChange}
            className={inputClase}
            placeholder="Ej: 3"
          />
          {errores.edad && <p className={errorClase}>{errores.edad}</p>}
        </div>

        <div>
          <label className={labelClase}>Peso (kg)</label>
          <input
            type="number"
            step="0.1"
            name="peso"
            value={form.peso}
            onChange={handleChange}
            className={inputClase}
            placeholder="Ej: 25.5"
          />
          {errores.peso && <p className={errorClase}>{errores.peso}</p>}
        </div>

        <div>
          <label className={labelClase}>Estado de salud</label>
          <select
            name="estadoSalud"
            value={form.estadoSalud}
            onChange={handleChange}
            className={inputClase}
          >
            {ESTADOS_SALUD.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClase}>Estado de adopción</label>
          <select
            name="estadoAdopcion"
            value={form.estadoAdopcion}
            onChange={handleChange}
            className={inputClase}
          >
            {ESTADOS_ADOPCION.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </div>
      </div>

      {form.estadoSalud === "En tratamiento" && (
        <div className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-700">
          <span>Este perro requiere cuidados especiales.</span>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 transition-colors"
        >
          {perroEditando ? "Guardar cambios" : "Agregar perro"}
        </button>

        {perroEditando && (
          <button
            type="button"
            onClick={handleCancelar}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
