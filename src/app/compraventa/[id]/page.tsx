import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { VehiculoGallery } from "@/components/VehiculoGallery";
import {
  buildWhatsAppVehiculoUrl,
  formatKms,
  formatPotencia,
  formatPrecio,
  formatTipoMotor,
  getPublicVehiculoById,
  PICOCARS_PHONE_HREF,
} from "@/lib/vehiculos";

interface VehiculoDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: VehiculoDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const vehiculo = await getPublicVehiculoById(id);

  if (!vehiculo) {
    return {
      title: "Vehículo no encontrado | Picocars",
    };
  }

  return {
    title: `${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.año}) | Picocars`,
    description: `${vehiculo.marca} ${vehiculo.modelo} del ${vehiculo.año}, ${formatKms(vehiculo.kms)}, ${formatTipoMotor(vehiculo.tipomotor)} por ${formatPrecio(vehiculo.precio)} en Picocars Málaga.`,
  };
}

export default async function VehiculoDetailPage({
  params,
}: VehiculoDetailPageProps) {
  const { id } = await params;
  const vehiculo = await getPublicVehiculoById(id);

  if (!vehiculo) {
    notFound();
  }

  const titulo = `${vehiculo.marca} ${vehiculo.modelo}`;
  const potencia = formatPotencia(vehiculo.potencia);
  const whatsappUrl = buildWhatsAppVehiculoUrl(vehiculo);

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen flex flex-col">
      {/* Navegación */}
      <nav className="max-w-6xl mx-auto w-full flex justify-between items-center border-b border-zinc-800 py-6 px-6">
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

      {/* Contenido Principal */}
      <main className="flex-grow max-w-6xl mx-auto p-6 w-full mt-4 mb-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Columna Izquierda: Galería de Fotos */}
        <VehiculoGallery
          fotos={vehiculo.fotos}
          titulo={titulo}
          vendido={vehiculo.vendido}
        />

        {/* Columna Derecha: Datos y Contacto */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">
                  {vehiculo.marca}
                </p>
                <h2 className="text-3xl font-bold text-white">{titulo}</h2>
              </div>
              <span className="text-3xl font-bold text-blue-500">
                {formatPrecio(vehiculo.precio)}
              </span>
            </div>

            {/* Cuadrícula de especificaciones rápidas */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                <span className="block text-xs text-zinc-500 mb-1">Año</span>
                <span className="font-semibold text-white">{vehiculo.año}</span>
              </div>
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                <span className="block text-xs text-zinc-500 mb-1">
                  Kilómetros
                </span>
                <span className="font-semibold text-white">
                  {formatKms(vehiculo.kms)}
                </span>
              </div>
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                <span className="block text-xs text-zinc-500 mb-1">
                  Combustible
                </span>
                <span className="font-semibold text-white">
                  {formatTipoMotor(vehiculo.tipomotor)}
                </span>
              </div>
              <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                <span className="block text-xs text-zinc-500 mb-1">
                  Potencia
                </span>
                <span className="font-semibold text-white">
                  {potencia ?? "Consultar"}
                </span>
              </div>
            </div>

            <div className="mb-8 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5">
              <h3 className="text-lg font-semibold text-blue-400 mb-2">
                Revisión y garantía Picocars
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Vehículo revisado al detalle en nuestro taller de Málaga, con el
                mantenimiento al día y 1 año de garantía. Si quieres más
                información o concertar una visita para verlo sin compromiso,
                escríbenos por WhatsApp o llámanos directamente.
              </p>
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-blue-600 text-white py-4 px-6 rounded-xl font-bold hover:bg-blue-500 transition text-center shadow-lg"
            >
              {vehiculo.vendido
                ? "Consultar similares por WhatsApp"
                : "Contactar por WhatsApp"}
            </a>
            <a
              href={PICOCARS_PHONE_HREF}
              className="bg-zinc-800 text-zinc-100 px-6 py-4 rounded-xl font-semibold hover:bg-zinc-700 border border-zinc-700 transition text-center"
            >
              Llamar
            </a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 border-t border-zinc-800 pt-12 pb-6 mt-auto">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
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
        <div className="max-w-6xl mx-auto px-6 border-t border-zinc-800 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500">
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
