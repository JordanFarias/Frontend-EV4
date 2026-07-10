import { useState, useEffect, useMemo } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { REGISTROS_POR_PAGINA } from "./constants";
import DogForm from "./components/DogForm";
import DogList from "./components/DogList";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";

function App() {
  const [perros, setPerros] = useLocalStorage("perros-refugio", []);
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);
  const [perroEditando, setPerroEditando] = useState(null);

  function handleGuardar(perro) {
    setPerros((prev) => {
      const existe = prev.some((p) => p.id === perro.id);
      if (existe) {
        return prev.map((p) => (p.id === perro.id ? perro : p));
      }
      return [...prev, perro];
    });
    setPerroEditando(null);
  }

  function handleEditar(perro) {
    setPerroEditando(perro);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleEliminar(id) {
    if (confirm("¿Seguro que deseas eliminar este registro?")) {
      setPerros((prev) => prev.filter((p) => p.id !== id));
    }
  }

  function handleCancelarEdicion() {
    setPerroEditando(null);
  }

  const perrosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return perros;
    return perros.filter(
      (p) =>
        p.nombre.toLowerCase().includes(termino) || p.raza.toLowerCase().includes(termino)
    );
  }, [perros, busqueda]);

  const totalPaginas = Math.max(
    1,
    Math.ceil(perrosFiltrados.length / REGISTROS_POR_PAGINA)
  );

  // Si la búsqueda deja la página actual fuera de rango, la reajustamos
  useEffect(() => {
    if (paginaActual > totalPaginas) setPaginaActual(totalPaginas);
  }, [totalPaginas, paginaActual]);

  const perrosPaginados = useMemo(() => {
    const inicio = (paginaActual - 1) * REGISTROS_POR_PAGINA;
    return perrosFiltrados.slice(inicio, inicio + REGISTROS_POR_PAGINA);
  }, [perrosFiltrados, paginaActual]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-teal-100">
        <div className="max-w-5xl mx-auto px-4 py-5 flex items-center gap-4">
          <img src="/logo.png" alt="Logo refugio" className="w-14 h-14 object-contain" />
          <div>
            <h1 className="text-2xl font-bold text-teal-800">Gestión de Adopción de Perros</h1>
            <p className="text-sm text-gray-500 mt-1">
              Refugio de razas grandes — administra los perros disponibles para adopción.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <DogForm
          onGuardar={handleGuardar}
          perroEditando={perroEditando}
          onCancelarEdicion={handleCancelarEdicion}
        />

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2 className="text-lg font-semibold text-teal-800">
              Perros registrados{" "}
              <span className="text-sm font-normal text-gray-400">
                ({perrosFiltrados.length})
              </span>
            </h2>
            <div className="w-full sm:w-72">
              <SearchBar
                valor={busqueda}
                onChange={(v) => {
                  setBusqueda(v);
                  setPaginaActual(1);
                }}
              />
            </div>
          </div>

          <DogList perros={perrosPaginados} onEditar={handleEditar} onEliminar={handleEliminar} />

          <Pagination
            paginaActual={paginaActual}
            totalPaginas={totalPaginas}
            onCambiarPagina={setPaginaActual}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
