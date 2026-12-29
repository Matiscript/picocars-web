import { cache } from "react";
import { unstable_rethrow } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type {
  PublicVehiculoConFotos,
  TipoMotor,
  VehiculoFotoRow,
} from "@/types/database";

const PUBLIC_VEHICULO_SELECT =
  'id, created_at, marca, modelo, "año", kms, precio, tipomotor, vendido, potencia, fotos:"vehiculo-fotos"(id, created_at, vehiculo_id, foto_url)';

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const PICOCARS_WHATSAPP_NUMBER = "34631663523";
export const PICOCARS_PHONE_HREF = "tel:+34631663523";

const TIPO_MOTOR_LABELS: Record<TipoMotor, string> = {
  gasolina: "Gasolina",
  diesel: "Diésel",
  hibrido: "Híbrido",
  electrico: "Eléctrico",
};

function sortVehiculoFotos(fotos: VehiculoFotoRow[]): VehiculoFotoRow[] {
  return [...fotos].sort((a, b) => {
    const timeDiff =
      new Date(a.created_at).getTime() - new Date(b.created_at).getTime();

    if (timeDiff !== 0) {
      return timeDiff;
    }

    return a.id - b.id;
  });
}

export async function getPublicVehiculos(): Promise<{
  vehiculos: PublicVehiculoConFotos[];
  error: string | null;
}> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("vehiculos")
      .select(PUBLIC_VEHICULO_SELECT)
      .order("vendido", { ascending: true })
      .order("created_at", { ascending: false })
      .order("created_at", { referencedTable: "fotos", ascending: true })
      .order("id", { referencedTable: "fotos", ascending: true });

    if (error) {
      console.error("Error al consultar vehículos públicos:", error);
      return {
        vehiculos: [],
        error: "No se pudo cargar el catálogo en este momento.",
      };
    }

    const vehiculos: PublicVehiculoConFotos[] = (data ?? []).map((row) => ({
      ...row,
      precio: Number(row.precio),
      fotos: sortVehiculoFotos(row.fotos ?? []),
    }));

    return { vehiculos, error: null };
  } catch (err) {
    unstable_rethrow(err);
    console.error("Error inesperado al cargar el catálogo:", err);
    return {
      vehiculos: [],
      error: "No se pudo cargar el catálogo en este momento.",
    };
  }
}

export const getPublicVehiculoById = cache(
  async (id: string): Promise<PublicVehiculoConFotos | null> => {
    if (!UUID_REGEX.test(id)) {
      return null;
    }

    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("vehiculos")
        .select(PUBLIC_VEHICULO_SELECT)
        .eq("id", id)
        .order("created_at", { referencedTable: "fotos", ascending: true })
        .order("id", { referencedTable: "fotos", ascending: true })
        .maybeSingle();

      if (error) {
        console.error("Error al consultar vehículo público:", error);
        return null;
      }

      if (!data) {
        return null;
      }

      return {
        ...data,
        precio: Number(data.precio),
        fotos: sortVehiculoFotos(data.fotos ?? []),
      };
    } catch (err) {
      unstable_rethrow(err);
      console.error("Error inesperado al cargar el vehículo:", err);
      return null;
    }
  }
);

export function formatPrecio(precio: number): string {
  const formatted = new Intl.NumberFormat("es-ES", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(precio));

  return `${formatted} €`;
}

export function formatKms(kms: number): string {
  const formatted = new Intl.NumberFormat("es-ES").format(kms);
  return `${formatted} km`;
}

export function formatTipoMotor(tipomotor: TipoMotor): string {
  return TIPO_MOTOR_LABELS[tipomotor];
}

export function formatPotencia(potencia: number | null): string | null {
  if (potencia === null || potencia <= 0) {
    return null;
  }

  return `${potencia} CV`;
}

export function buildWhatsAppVehiculoUrl(
  vehiculo: Pick<
    PublicVehiculoConFotos,
    "marca" | "modelo" | "año" | "precio" | "vendido"
  >
): string {
  const message = vehiculo.vendido
    ? `Hola Picocars, he visto el ${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.año}) en vuestra web. ¿Tenéis algún vehículo similar disponible?`
    : `Hola Picocars, estoy interesado en el ${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.año}) anunciado por ${formatPrecio(vehiculo.precio)}. ¿Sigue disponible?`;

  return `https://wa.me/${PICOCARS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
