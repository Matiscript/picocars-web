import Link from "next/link";

export default function VehiculoNotFound() {
  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen flex flex-col">
      <nav className="max-w-5xl mx-auto w-full flex justify-between items-center border-b border-zinc-800 py-6 px-6">
        <h1 className="text-xl font-bold text-blue-500 tracking-wider">
          PICOCARS{" "}
          <span className="text-zinc-500 text-sm font-normal">| Vehículo</span>
        </h1>
        <Link
          href="/compraventa"
          className="text-sm font-semibold text-zinc-400 hover:text-white transition"
        >
          ← Volver al catálogo
        </Link>
      </nav>

      <main className="flex-grow max-w-3xl mx-auto p-6 w-full flex items-center justify-center">
        <div className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-10 text-center shadow-lg shadow-black/50">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-3">
            404
          </p>
          <h2 className="text-3xl font-bold text-white mb-4">
            Vehículo no encontrado
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-md mx-auto">
            El vehículo que buscas no existe o ya no está disponible en el
            catálogo.
          </p>
          <Link
            href="/compraventa"
            className="inline-block bg-blue-600 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-blue-500 transition shadow-lg"
          >
            Ver catálogo disponible
          </Link>
        </div>
      </main>
    </div>
  );
}
