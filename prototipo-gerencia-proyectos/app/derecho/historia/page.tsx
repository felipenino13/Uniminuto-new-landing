import type { Metadata } from "next";
import { LandingHistoria } from "../../components/landing-historia";
import { imagenPerfil, ofertaDerecho, planDerecho } from "../contenido";

export const metadata: Metadata = {
  title: "De escuchar un conflicto a orientar decisiones | Derecho UNIMINUTO Virtual",
  description: "Descubre cómo el pregrado virtual en Derecho puede ayudarte a analizar conflictos, sustentar argumentos y orientar decisiones.",
  robots: { index: false, follow: false },
};

export default function HistoriaDerecho() {
  return (
    <LandingHistoria
      oferta={ofertaDerecho}
      plan={planDerecho}
      banner={{
        programa: "Pregrado en Derecho",
        titulo: "De escuchar un conflicto a",
        destacado: "orientar decisiones",
        texto: "Quizá ya seas la persona a la que otros acuden cuando surge un desacuerdo. Estudiar Derecho te prepara para ordenar los hechos, interpretar las normas y explicar las opciones con criterio jurídico.",
        imagen: "/landing/derecho/hero-key-visual.webp",
        encuadre: "origin-[40%_58%] translate-x-[14%] scale-150 object-[52%_center]",
      }}
      recorrido={{
        titulo: "Un mismo conflicto, dos versiones",
        caso: "Imagina que dos vecinos llevan semanas discutiendo por el ruido en su edificio. Cada uno cuenta lo ocurrido de forma distinta y ninguno sabe qué hacer tras una primera conversación. Así podrías analizar la situación durante tu formación.",
        decisiones: [
          {
            titulo: "Escucha y ordena los hechos",
            texto: "Reconstruye lo ocurrido con ambas versiones, distingue qué hechos están respaldados e identifica qué información falta.",
          },
          {
            titulo: "Construye un argumento",
            texto: "Estudia qué normas podrían aplicar y explica cómo se relacionan con los hechos. Considera también los argumentos de la otra parte.",
          },
          {
            titulo: "Evalúa posibles acuerdos",
            texto: "Aplica técnicas de negociación para identificar intereses, comparar alternativas y plantear compromisos que ambas partes puedan entender.",
          },
        ],
        resultado: "Un análisis que distingue los hechos de las suposiciones y explica qué alternativas podrían considerar los vecinos y por qué.",
      }}
      dedicacion="El pregrado dura diez semestres. Reserva tiempo para leer, investigar, practicar la argumentación y aplicar lo aprendido en espacios formativos como el consultorio jurídico."
      financiacion="Consulta con un asesor las alternativas de financiación, sus plazos y los requisitos aplicables a tu periodo de ingreso."
      transformacion={{
        titulo: "Vuelves al conflicto con criterio jurídico",
        texto: "Ante ese mismo desacuerdo, puedes explicar qué hechos importan, qué límites tiene cada alternativa y cuándo conviene buscar orientación especializada.",
        cierre: "Tu aporte será traducir el análisis jurídico en opciones claras para que cada persona pueda decidir con más información.",
        imagen: imagenPerfil,
        alt: "Dos personas revisan documentos de un caso en una mesa de trabajo.",
      }}
    />
  );
}
