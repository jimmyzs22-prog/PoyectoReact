import { useState } from "react";

export default function Agenda() {
  const [contactos, setContactos] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [nuevo, setNuevo] = useState({ nombre: "", correo: "", telefono: "" });

  const agregarContacto = () => {
    if (!nuevo.nombre || !nuevo.correo || !nuevo.telefono) return;
    setContactos([...contactos, { ...nuevo, id: Date.now() }]);
    setNuevo({ nombre: "", correo: "", telefono: "" });
  };

  const eliminarContacto = (id) => {
    setContactos(contactos.filter((c) => c.id !== id));
  };

  const contactosFiltrados = contactos.filter((c) =>
    c.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Agenda de Contactos</h1>

      {/* Formulario */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Nombre"
          value={nuevo.nombre}
          onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
          className="border p-1"
        />
        <input
          type="email"
          placeholder="Correo"
          value={nuevo.correo}
          onChange={(e) => setNuevo({ ...nuevo, correo: e.target.value })}
          className="border p-1"
        />
        <input
          type="tel"
          placeholder="Teléfono"
          value={nuevo.telefono}
          onChange={(e) => setNuevo({ ...nuevo, telefono: e.target.value })}
          className="border p-1"
        />
        <button onClick={agregarContacto} className="bg-blue-500 text-white px-3 rounded">
          Agregar
        </button>
      </div>

      {/* Filtro */}
      <input
        type="text"
        placeholder="Buscar por nombre"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        className="border p-1 mb-4 w-full"
      />

      {/* Lista */}
      {contactosFiltrados.length === 0 ? (
        <p className="text-gray-500">No hay contactos registrados</p>
      ) : (
        <ul className="space-y-2">
          {contactosFiltrados.map((c) => (
            <li key={c.id} className="flex justify-between border p-2 rounded">
              <span>
                <b>{c.nombre}</b> - {c.correo} - {c.telefono}
              </span>
              <button
                onClick={() => eliminarContacto(c.id)}
                className="bg-red-500 text-white px-2 rounded"
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}