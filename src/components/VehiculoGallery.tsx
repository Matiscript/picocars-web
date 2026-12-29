"use client";

import { useState } from "react";
import Image from "next/image";
import type { VehiculoFotoRow } from "@/types/database";

interface VehiculoGalleryProps {
  fotos: VehiculoFotoRow[];
  titulo: string;
  vendido: boolean;
}

export function VehiculoGallery({
  fotos,
  titulo,
  vendido,
}: VehiculoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (fotos.length === 0) {
    return (
      <div className="space-y-4">
        <div className="relative w-full h-80 lg:h-[420px] bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-zinc-500 text-sm px-6 text-center">
          Sin fotografías disponibles para este vehículo
          {vendido && (
            <div className="absolute top-4 right-4 bg-zinc-950/90 text-zinc-300 border border-zinc-700 text-xs font-bold px-3 py-1 rounded-full shadow-md">
              VENDIDO
            </div>
          )}
        </div>
      </div>
    );
  }

  const safeIndex = selectedIndex < fotos.length ? selectedIndex : 0;
  const activeFoto = fotos[safeIndex];
  const hasMultiple = fotos.length > 1;

  const handlePrevious = () => {
    setSelectedIndex((current) =>
      current === 0 ? fotos.length - 1 : current - 1
    );
  };

  const handleNext = () => {
    setSelectedIndex((current) =>
      current === fotos.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div className="space-y-4">
      {/* Foto Principal */}
      <div className="relative w-full h-80 sm:h-96 lg:h-[420px] bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <Image
          src={activeFoto.foto_url}
          alt={`${titulo} - Fotografía ${safeIndex + 1}`}
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />

        <div
          className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full shadow-md ${
            vendido
              ? "bg-zinc-950/90 text-zinc-300 border border-zinc-700"
              : "bg-blue-600 text-white"
          }`}
        >
          {vendido ? "VENDIDO" : "DISPONIBLE"}
        </div>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-zinc-950/75 hover:bg-zinc-950 text-white w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center transition cursor-pointer"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Foto siguiente"
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-zinc-950/75 hover:bg-zinc-950 text-white w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center transition cursor-pointer"
            >
              ›
            </button>
            <div className="absolute bottom-4 right-4 bg-zinc-950/80 text-zinc-200 text-xs font-semibold px-3 py-1 rounded-full border border-zinc-800">
              {safeIndex + 1} / {fotos.length}
            </div>
          </>
        )}
      </div>

      {/* Miniaturas */}
      {hasMultiple && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
          {fotos.map((foto, index) => {
            const isSelected = index === safeIndex;

            return (
              <button
                key={foto.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Ver fotografía ${index + 1} de ${titulo}`}
                aria-pressed={isSelected}
                className={`relative h-20 bg-zinc-900 rounded-xl overflow-hidden border transition cursor-pointer ${
                  isSelected
                    ? "border-blue-500 ring-2 ring-blue-500/40"
                    : "border-zinc-800 hover:border-blue-500"
                }`}
              >
                <Image
                  src={foto.foto_url}
                  alt={`${titulo} - Miniatura ${index + 1}`}
                  fill
                  sizes="(max-width: 1024px) 25vw, 120px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
