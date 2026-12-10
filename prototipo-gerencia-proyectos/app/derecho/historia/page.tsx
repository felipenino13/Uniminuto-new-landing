import type { Metadata } from "next";
import { LandingHistoria } from "../../components/landing-historia";
import { imagenPerfil, ofertaDerecho, planDerecho } from "../contenido";

export const metadata: Metadata = {
  title: "De escuchar un problema a buscar soluciones | Derecho UNIMINUTO Virtual",
  description: "Conoce cómo estudiar Derecho en modalidad virtual te ayuda a entender un conflicto y a explicar qué opciones tiene cada persona.",
  robots: { index: false, follow: false },
};

export default function HistoriaDerecho() {
  return (
    <LandingHistoria
      oferta={ofertaDerecho}
      plan={planDerecho}
      banner={{
        programa: "Pregrado en Derecho",
        titulo: "De escuchar un problema a",
        destacado: "buscar soluciones",
        texto: "Si otros acuden a ti cuando tienen un problema, estudiar Derecho te ayuda a entender qué pasó y a explicar qué opciones tienen.",
        imagen: "/landing/derecho/hero-key-visual.webp",
        encuadre: "origin-[40%_58%] translate-x-[14%] scale-150 object-[52%_center]",
      }}
      recorrido={{
        titulo: "Dos vecinos, dos versiones",
        caso: "Dos vecinos discuten por el ruido en su edificio. Cada uno cuenta algo distinto. ¿Por dónde empiezas?",
        decisiones: [
          {
            titulo: "Escucha a los dos vecinos",
            texto: "Aclara qué pasó y qué falta por saber.",
          },
          {
            titulo: "Revisa qué reglas aplican",
            texto: "Explica qué reglas tienen que ver con el ruido y por qué.",
          },
          {
            titulo: "Busca un acuerdo",
            texto: "Propón opciones que tengan en cuenta lo que necesita cada vecino.",
          },
        ],
        resultado: "Los vecinos entienden qué pueden hacer y cómo dar el siguiente paso.",
      }}
      dedicacion={[
        "Estudias en modalidad virtual durante diez semestres.",
        "Dedicas tiempo a leer casos y a defender tus ideas.",
        "Pones en práctica lo aprendido en el consultorio jurídico.",
      ]}
      financiacion="Pide a un asesor que te explique las opciones de pago, los plazos y los requisitos."
      transformacion={{
        titulo: "Ahora puedes ayudar a otros a decidir",
        texto: [
          "Explicas el problema con palabras claras.",
          "Muestras qué opciones tiene cada persona.",
          "Ayudas a identificar el siguiente paso.",
        ],
        cierre: "Ante el mismo desacuerdo, ahora puedes guiar la conversación para que los vecinos decidan con más información.",
        imagen: imagenPerfil,
        alt: "Dos personas revisan documentos de un caso en una mesa de trabajo.",
      }}
    />
  );
}
