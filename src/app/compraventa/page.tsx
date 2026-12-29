import Image from "next/image";
import Link from "next/link";
import {
  formatKms,
  formatPotencia,
  formatPrecio,
  formatTipoMotor,
  getPublicVehiculos,
  PICOCARS_WHATSAPP_NUMBER,
} from "@/lib/vehiculos";

export default async function Compraventa() {
  const { vehiculos, error } = await getPublicVehiculos();
  const whatsappGeneralUrl = `https://wa.me/${PICOCARS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hola Picocars, me gustaría consultar qué vehículos de ocasión tenéis disponibles actualmente."
  )}`;

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen flex flex-col">
      {/* Navegación */}
      <nav className="max-w-5xl mx-auto w-full flex justify-between items-center border-b border-zinc-800 py-6 px-6">
        <h1 className="text-xl font-bold text-blue-500 tracking-wider">
          PICOCARS{" "}
          <span className="text-zinc-500 text-sm font-normal">| Ocasión</span>
        </h1>
        <Link
          href="/"
          className="text-sm font-semibold text-zinc-400 hover:text-white transition"
        >
          ← Volver al inicio
        </Link>
      </nav>

      <main className="flex-grow max-w-5xl mx-auto p-6 w-full mt-6">
        {/* Cabecera del Catálogo */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Catálogo de Vehículos</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Todos nuestros coches se entregan 100% revisados y con el
            mantenimiento al día. Transparencia total en cada venta.
          </p>
        </div>

        {/* Estado de error */}
        {error ? (
          <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-10 md:p-14 text-center mb-20 shadow-lg shadow-black/50">
            <h3 className="text-2xl font-bold text-white mb-3">
              No pudimos cargar el catálogo
            </h3>
            <p className="text-zinc-400 max-w-xl mx-auto mb-8 text-sm leading-relaxed">
              {error} Puedes intentarlo de nuevo en unos instantes o escribirnos
              directamente por WhatsApp para consultar el stock disponible.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/compraventa"
                className="bg-zinc-800 text-zinc-100 px-6 py-3.5 rounded-xl font-semibold hover:bg-zinc-700 border border-zinc-700 transition"
              >
                Reintentar
              </Link>
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-blue-500 transition shadow-lg"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        ) : vehiculos.length === 0 ? (
          /* Estado vacío limpio */
          <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-10 md:p-14 text-center mb-20 shadow-lg shadow-black/50">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-3">
              Stock actualizado
            </p>
            <h3 className="text-2xl font-bold text-white mb-3">
              Aún no hay vehículos publicados
            </h3>
            <p className="text-zinc-400 max-w-xl mx-auto mb-8 text-sm leading-relaxed">
              Estamos preparando próximas entradas revisadas en nuestro taller.
              Si buscas un modelo concreto, escríbenos por WhatsApp y te
              avisamos en cuanto entre.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-blue-500 transition shadow-lg"
              >
                Consultar por WhatsApp
              </a>
              <Link
                href="/"
                className="bg-zinc-800 text-zinc-100 px-6 py-3.5 rounded-xl font-semibold hover:bg-zinc-700 border border-zinc-700 transition"
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        ) : (
          /* Grid del Catálogo de Coches */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {vehiculos.map((coche) => {
              const primeraFoto = coche.fotos[0];
              const potencia = formatPotencia(coche.potencia);

              return (
                <div
                  key={coche.id}
                  className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 shadow-lg shadow-black/50 group flex flex-col"
                >
                  <div className="relative h-64 overflow-hidden bg-zinc-800">
                    {primeraFoto ? (
                      <Image
                        src={primeraFoto.foto_url}
                        alt={`${coche.marca} ${coche.modelo}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover group-hover:scale-110 transition duration-500"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-zinc-800/80 px-4 text-center text-sm text-zinc-400">
                        Sin fotografía disponible
                      </div>
                    )}

                    <div
                      className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full shadow-md ${
                        coche.vendido
                          ? "bg-zinc-950/90 text-zinc-300 border border-zinc-700"
                          : "bg-blue-600 text-white"
                      }`}
                    >
                      {coche.vendido ? "VENDIDO" : "DISPONIBLE"}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition">
                        {coche.marca} {coche.modelo}
                      </h3>
                      <span className="text-xl font-bold text-blue-500 shrink-0">
                        {formatPrecio(coche.precio)}
                      </span>
                    </div>

                    <p className="text-zinc-400 text-sm mb-6">
                      {potencia
                        ? `${formatTipoMotor(coche.tipomotor)} · ${potencia} · 100% revisado en Picocars.`
                        : `${formatTipoMotor(coche.tipomotor)} · 100% revisado en Picocars.`}
                    </p>

                    <div
                      className={`grid gap-2 mb-8 text-center text-xs text-zinc-300 ${
                        potencia ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"
                      }`}
                    >
                      <div className="bg-zinc-950 py-2 px-1 rounded-lg border border-zinc-800">
                        📅 {coche.año}
                      </div>
                      <div className="bg-zinc-950 py-2 px-1 rounded-lg border border-zinc-800">
                        🛣️ {formatKms(coche.kms)}
                      </div>
                      <div className="bg-zinc-950 py-2 px-1 rounded-lg border border-zinc-800">
                        ⛽ {formatTipoMotor(coche.tipomotor)}
                      </div>
                      {potencia && (
                        <div className="bg-zinc-950 py-2 px-1 rounded-lg border border-zinc-800">
                          ⚡ {potencia}
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/compraventa/${coche.id}`}
                      className="mt-auto bg-zinc-800 text-center py-4 rounded-xl font-bold tracking-wide hover:bg-blue-500 hover:text-zinc-950 transition w-full shadow-lg"
                    >
                      Ver Detalles
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 border-t border-zinc-800 pt-12 pb-6 mt-auto">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <h3 className="text-lg font-bold text-amber-500 mb-4 tracking-wider">
              PICOCARS
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Tu taller de confianza especializado en chapa, pintura y la
              selección de los mejores vehículos de ocasión. Calidad, rapidez y
              transparencia en cada detalle.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Contacto</h3>
            <ul className="text-sm text-zinc-400 space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-zinc-500">📍</span>
                <span>
                  Polígono Industrial San Luis
                  <br />
                  C. Lisboa, 4, Cruz de Humilladero, 29006 Málaga
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-zinc-500">📞</span>
                <span>+34 631 66 35 23</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-zinc-500">✉️</span>
                <span>info@picocars.com</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-4">
              Horario de Taller
            </h3>
            <ul className="text-sm text-zinc-400 space-y-2">
              <li className="flex justify-between border-b border-zinc-800 pb-2">
                <span>Lunes - Viernes:</span>
                <span className="text-white">
                  09:00 - 14:00 | 16:00 - 19:30
                </span>
              </li>
              <li className="flex justify-between border-b border-zinc-800 pb-2 pt-2">
                <span>Sábados:</span>
                <span className="text-white">10:00 - 13:30</span>
              </li>
              <li className="flex justify-between pt-2">
                <span>Domingos:</span>
                <span className="text-amber-500 font-semibold">Cerrado</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-6 border-t border-zinc-800 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500">
          <p>&copy; 2026 Picocars. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-amber-500 transition">
              Aviso Legal
            </Link>
            <Link href="#" className="hover:text-amber-500 transition">
              Política de Privacidad
            </Link>
            <Link href="#" className="hover:text-amber-500 transition">
              Cookies
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
