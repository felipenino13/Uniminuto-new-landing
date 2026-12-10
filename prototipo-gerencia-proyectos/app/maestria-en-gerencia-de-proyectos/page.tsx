import type { Metadata } from "next";
import { LandingCampanaV02 } from "../components/landing-campana-v02";

const testimonios = [
  {
    nombre: "Génesis Piñeros",
    imagen: "/landing/imagen-testominio.png",
    texto: "UNIMINUTO me brindó la flexibilidad que necesitaba con sus horarios flexibles, lo que me permitió",
    destacado: "estudiar sin poner en pausa mi rol en casa o en el trabajo",
  },
  {
    nombre: "Valeria Rojas",
    imagen: "/landing/testimonio-ficticio-valeria-v02.webp",
    texto: "Antes organizaba los proyectos sobre la marcha. Aprender a planear cada etapa me ayudó a",
    destacado: "detectar riesgos antes de que se convirtieran en problemas",
  },
  {
    nombre: "Diego Salazar",
    imagen: "/landing/testimonio-ficticio-diego-v02.webp",
    texto: "Empecé a llevar indicadores a las reuniones con mi equipo. Ahora podemos",
    destacado: "decidir qué ajustar con datos y hacer seguimiento a los acuerdos",
  },
];

export const metadata: Metadata = {
  title: "Maestría en Gerencia de Proyectos | Prototipo V02",
};

export default function MaestriaEnGerenciaDeProyectos() {
  return (
    <LandingCampanaV02
      hero={{
        imagen: {
          src: "/landing/hero-gerencia-key-visual.webp",
          encuadre: "top-[27%] aspect-[1592/1832] w-[clamp(900px,65vw,1320px)] translate-x-[-34%] translate-y-[-37%] [mask-image:linear-gradient(to_right,transparent,#000_22%,#000_83%,transparent),linear-gradient(to_bottom,#000_88%,transparent)] [mask-composite:intersect]",
        },
      }}
      perfil={{
        resumen: <b>Lidera proyectos viables, estratégicos y con resultados medibles</b>,
        texto: (
          <>
            Aprenderás a <b>formular, dirigir y evaluar proyectos</b> con metodologías reconocidas internacionalmente.
            Podrás estructurar y sustentar iniciativas con herramientas como <b>Business Model Canvas y Business Case</b>,
            alinearlas con la estrategia de una organización y <b>movilizar recursos y equipos</b> para lograr resultados
            en contextos empresariales y sociales.
          </>
        ),
        fondo: "/landing/fondo-perfil-gerencia-v02.png",
        imagen: "/landing/perfil-gerencia-v02.png",
        alt: "Una gerente de proyectos revisa el cronograma y los recursos con su equipo.",
      }}
      tituloAprendizajes="Qué podrás hacer al graduarte"
      financiacion={{
        encabezado: "Costos y financiación",
        titulo: (
          <>
            <span className="block">Financiación de hasta el</span>{" "}
            <span className="mt-1 flex flex-wrap items-baseline gap-x-2.5">
              <span className="text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-extrabold tracking-tight whitespace-nowrap text-[#ffdd33] tabular-nums">
                100 %
              </span>{" "}
              <span className="whitespace-nowrap">de tus estudios</span>
            </span>
          </>
        ),
        texto: "Tenemos convenios con aliados para subsidiar tu matrícula y financiar tu programa",
        aliados: [
          { logo: "/landing/logo-cooperativa-minuto-de-dios-blanco-02.png", nombre: "Cooperativa Minuto de Dios", ancho: 2174, alto: 802 },
          { logo: "/landing/logo-fincomercio-blanco-02.png", nombre: "Fincomercio", ancho: 1097, alto: 294 },
        ],
        beneficios: [
          "Elige entre opciones de corto y largo plazo",
          "Calcula una cuota estimada antes de solicitar",
          "Obtén subsidio de Uniminuto para toda tu carrera",
        ],
      }}
      tituloBeneficios="Creces junto a una comunidad que te acompaña"
      testimonios={testimonios}
      tituloTestimonios="Construyamos juntos una nueva historia"
      notaTestimonios="Vista previa. La sección incluye testimonios ficticios y retratos de muestra."
    />
  );
}
