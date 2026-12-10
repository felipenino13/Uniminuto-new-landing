import type { Metadata } from "next";
import { LandingCampanaV02 } from "../components/landing-campana-v02";
import { aprendizajesDerecho, beneficiosDerecho, imagenPerfil, ofertaDerecho, planDerecho, testimoniosDerecho } from "./contenido";

export const metadata: Metadata = {
  title: "Derecho Virtual | UNIMINUTO · Piloto V02",
  description: "Conoce el pregrado virtual en Derecho, sus opciones de matrícula y su plan de estudios.",
  robots: { index: false, follow: false },
};

export default function Derecho() {
  return (
    <LandingCampanaV02
      hero={{
        oferta: { ...ofertaDerecho, subsidio: "43,8 %" },
        imagen: {
          src: "/landing/derecho/hero-key-visual.webp",
          encuadre: "top-[27%] aspect-[2664/1990] w-[max(116%,1600px)] translate-x-[-45.5%] translate-y-[-43.5%]",
        },
      }}
      perfil={{
        resumen: "Analiza un problema jurídico y explica qué opciones tiene cada persona.",
        texto: "Podrás interpretar normas, sustentar argumentos y formular alternativas ante conflictos. La formación integra investigación y ética para que puedas orientar decisiones y defender derechos con criterio profesional.",
        fondo: "/landing/derecho/fondo-hero-sin-personaje.webp",
        fondoOscuro: true,
        imagen: imagenPerfil,
        alt: "Dos personas revisan documentos en una mesa de trabajo.",
      }}
      aprendizajes={aprendizajesDerecho}
      plan={planDerecho}
      financiacion={{
        encabezado: "Matrícula y opciones de financiación",
        oferta: ofertaDerecho,
        periodo: "Valor de referencia · confirma el periodo con un asesor",
        resumen: "Consulta las condiciones del subsidio y las alternativas disponibles para el periodo en el que quieres ingresar.",
        titulo: "Organiza el pago de tu matrícula",
        texto: "UNIMINUTO anuncia opciones de financiación de hasta el 100 %. Confirma con un asesor los requisitos y las alternativas aplicables a tu caso.",
      }}
      beneficios={beneficiosDerecho}
      testimonios={testimoniosDerecho}
      notaTestimonios="Vista previa con testimonios ficticios y retratos generados."
    />
  );
}
