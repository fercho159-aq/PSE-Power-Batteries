// Registro del blog. Cada nota vive en src/content/blog/<slug>.tsx y exporta
// un `Articulo`; para publicar una nueva basta con agregarla a ARTICULOS.

import type { ComponentType } from "react";

import { articulo as bateriasSelladasCdmx } from "@/content/blog/baterias-selladas-cdmx";
import { articulo as comoProlongarVidaUtilBateria } from "@/content/blog/como-prolongar-vida-util-bateria";
import { articulo as elegirBateriasAgmRespaldoConfiables } from "@/content/blog/elegir-baterias-agm-respaldo-confiables";
import { articulo as queTipoDeBateriaNecesitaTuEquipo } from "@/content/blog/que-tipo-de-bateria-necesita-tu-equipo";
import { articulo as marcasDeBateriasSelladas } from "@/content/blog/marcas-de-baterias-selladas";
import { articulo as calcularBateriaParaNoBreak } from "@/content/blog/calcular-bateria-para-no-break";
import { articulo as bateriasDeCicloProfundo } from "@/content/blog/baterias-de-ciclo-profundo";
import { articulo as porQueUnaBateriaPierdeCapacidad } from "@/content/blog/por-que-una-bateria-pierde-capacidad";
import { articulo as bateriasDeLitioVentajasAplicaciones } from "@/content/blog/baterias-de-litio-ventajas-aplicaciones";
import { articulo as importanciaSistemaRespaldoEnergia } from "@/content/blog/importancia-sistema-respaldo-energia";
import { articulo as funcionBateriasSistemaSolar } from "@/content/blog/funcion-baterias-sistema-solar";
import { articulo as bateriasParaEquiposMedicos } from "@/content/blog/baterias-para-equipos-medicos";
import { articulo as bateriasParaSistemasDeSeguridad } from "@/content/blog/baterias-para-sistemas-de-seguridad";
import { articulo as bateriasParaTelecomunicacionesRespaldoEnergia } from "@/content/blog/baterias-para-telecomunicaciones-respaldo-energia";
import { articulo as bateriasParaEquiposDeEmergencia } from "@/content/blog/baterias-para-equipos-de-emergencia";
import { articulo as bateriasParaMontacargasElectricos } from "@/content/blog/baterias-para-montacargas-electricos";
import { articulo as queEsElVoltajeDeUnaBateria } from "@/content/blog/que-es-el-voltaje-de-una-bateria";
import { articulo as sistemasSolaresAisladosBateriasOffGrid } from "@/content/blog/sistemas-solares-aislados-baterias-off-grid";
import { articulo as bateriasMarinasParaEmbarcaciones } from "@/content/blog/baterias-marinas-para-embarcaciones";
import { articulo as bateriasParaCentrosDeDatosUps } from "@/content/blog/baterias-para-centros-de-datos-ups";
import { articulo as bateriasSistemasSolaresAisladosOffGrid } from "@/content/blog/baterias-sistemas-solares-aislados-off-grid";
import { articulo as energiaEolicaYBateriasAlmacenamiento } from "@/content/blog/energia-eolica-y-baterias-almacenamiento";
import { articulo as bateriasTransporteFerroviarioEnergiaRespaldo } from "@/content/blog/baterias-transporte-ferroviario-energia-respaldo";
import { articulo as bateriasAgriculturaEnergiaCampo } from "@/content/blog/baterias-agricultura-energia-campo";
import { articulo as bateriasSistemasHvacRespaldoEnergetico } from "@/content/blog/baterias-sistemas-hvac-respaldo-energetico";
import { articulo as bateriasParaHerramientasDeConstruccion } from "@/content/blog/baterias-para-herramientas-de-construccion";
import { articulo as bateriasParaHospitalesYClinicas } from "@/content/blog/baterias-para-hospitales-y-clinicas";

export type PreguntaFrecuente = { pregunta: string; respuesta: string };

export type Articulo = {
  slug: string;
  titulo: string;
  /** Meta description: 140–160 caracteres, incluye la palabra clave. */
  descripcion: string;
  palabraClave: string;
  /** ISO yyyy-mm-dd */
  fecha: string;
  categoria: string;
  minutosLectura: number;
  imagen: { src: string; alt: string };
  Contenido: ComponentType;
  /** Se muestran al final y se publican como FAQPage en JSON-LD. */
  preguntas?: PreguntaFrecuente[];
};

export const ARTICULOS: Articulo[] = [bateriasParaHospitalesYClinicas, bateriasParaHerramientasDeConstruccion, bateriasSistemasHvacRespaldoEnergetico, bateriasAgriculturaEnergiaCampo, bateriasTransporteFerroviarioEnergiaRespaldo, energiaEolicaYBateriasAlmacenamiento, bateriasSistemasSolaresAisladosOffGrid, bateriasParaCentrosDeDatosUps, bateriasMarinasParaEmbarcaciones, sistemasSolaresAisladosBateriasOffGrid, queEsElVoltajeDeUnaBateria, bateriasParaMontacargasElectricos, bateriasParaEquiposDeEmergencia, bateriasParaTelecomunicacionesRespaldoEnergia, bateriasParaSistemasDeSeguridad, bateriasParaEquiposMedicos, funcionBateriasSistemaSolar, importanciaSistemaRespaldoEnergia, bateriasDeLitioVentajasAplicaciones, porQueUnaBateriaPierdeCapacidad, marcasDeBateriasSelladas, calcularBateriaParaNoBreak, bateriasDeCicloProfundo, queTipoDeBateriaNecesitaTuEquipo, elegirBateriasAgmRespaldoConfiables, comoProlongarVidaUtilBateria, bateriasSelladasCdmx].sort((a, b) =>
  b.fecha.localeCompare(a.fecha)
);

export function buscarArticulo(slug: string): Articulo | undefined {
  return ARTICULOS.find((a) => a.slug === slug);
}

export function formatearFecha(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
