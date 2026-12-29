export type TipoMotor = "gasolina" | "diesel" | "hibrido" | "electrico";

export interface Database {
  public: {
    Tables: {
      vehiculos: {
        Row: {
          id: string;
          created_at: string;
          marca: string;
          modelo: string;
          año: number;
          kms: number;
          precio: number;
          tipomotor: TipoMotor;
          vendido: boolean;
          potencia: number | null;
          matricula: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          marca: string;
          modelo: string;
          año: number;
          kms: number;
          precio: number;
          tipomotor: TipoMotor;
          vendido?: boolean;
          potencia?: number | null;
          matricula?: string | null;
        };
        Update: {
          id?: string;
          created_at?: string;
          marca?: string;
          modelo?: string;
          año?: number;
          kms?: number;
          precio?: number;
          tipomotor?: TipoMotor;
          vendido?: boolean;
          potencia?: number | null;
          matricula?: string | null;
        };
        Relationships: [];
      };
      "vehiculo-fotos": {
        Row: {
          id: number;
          created_at: string;
          vehiculo_id: string;
          foto_url: string;
        };
        Insert: {
          id?: number;
          created_at?: string;
          vehiculo_id: string;
          foto_url: string;
        };
        Update: {
          id?: number;
          created_at?: string;
          vehiculo_id?: string;
          foto_url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "vehiculo-fotos_vehiculo_id_fkey";
            columns: ["vehiculo_id"];
            isOneToOne: false;
            referencedRelation: "vehiculos";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      tipomotores: TipoMotor;
    };
    CompositeTypes: Record<string, never>;
  };
}

export type VehiculoRow = Database["public"]["Tables"]["vehiculos"]["Row"];
export type VehiculoFotoRow =
  Database["public"]["Tables"]["vehiculo-fotos"]["Row"];

/**
 * Public vehicle projection used on storefront pages.
 * Explicitly omits `matricula`, which is admin-only.
 */
export type PublicVehiculo = Omit<VehiculoRow, "matricula">;

export type PublicVehiculoConFotos = PublicVehiculo & {
  fotos: VehiculoFotoRow[];
};
