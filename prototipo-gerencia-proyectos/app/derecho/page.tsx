import type { Metadata } from "next";
import Image from "next/image";
import { FormacionAdicional } from "../components/formacion-adicional";
import { AccionesFlotantesV02 } from "../components/acciones-flotantes-v02";
import { BeneficiosV02, MatriculaSubsidiadaV02 } from "../components/contenido-v02";
import { HeroCampanaV02 } from "../components/hero-campana-v02";
import { ProgramaV02 } from "../components/programa-v02";
import { TestimoniosV02 } from "../components/testimonios-v02";
import { aprendizajesDerecho, beneficiosDerecho, imagenPerfil, ofertaDerecho, planDerecho, testimoniosDerecho } from "./contenido";

export const metadata: Metadata = {
  title: "Derecho Virtual | UNIMINUTO · Piloto V02",
  description: "Conoce el pregrado virtual en Derecho, sus opciones de matrícula y su plan de estudios.",
  robots: { index: false, follow: false },
};

export default function Derecho() {
  return (
    <div className="landing-v02">
      <main>
        <HeroCampanaV02
          oferta={{ ...ofertaDerecho, subsidio: "43,8 %" }}
          imagen={{ src: "/landing/derecho/hero-key-visual.webp", encuadre: "top-[27%] aspect-[2664/1990] w-[max(116%,1600px)] translate-x-[-45.5%] translate-y-[-43.5%]" }}
          pregunta="¿Tienes dudas sobre el pregrado?"
        />

        <section id="lo-que-seras" className="seccion-lo-que-seras scroll-mt-5">
          <div className="fondo-perfil-campana" aria-hidden="true">
            <Image
              src="/landing/derecho/fondo-hero-sin-personaje.webp"
              alt=""
              fill
              unoptimized
              className="object-cover object-[65%_65%] opacity-75 md:object-[center_65%]"
            />
          </div>
          <div className="contenedor-imagen">
            <div className="contenido-superior">
              <h2 className="titulo-imagen">Qué podrás hacer al graduarte</h2>
              <p className="texto-imagen">Analiza un problema jurídico y explica qué opciones tiene cada persona.</p>
            </div>
          </div>
          <div className="contenedor-cards">
            <div className="cardUNI">
              <div className="texto-card">Podrás interpretar normas, sustentar argumentos y formular alternativas ante conflictos. La formación integra investigación y ética para que puedas orientar decisiones y defender derechos con criterio profesional.</div>
              <div className="imagen-card overflow-hidden">
                <Image src={imagenPerfil} alt="Dos personas revisan documentos en una mesa de trabajo." fill sizes="(max-width: 640px) 90vw, 460px" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <BeneficiosV02 tipo="programa" contenido={aprendizajesDerecho} />
        <ProgramaV02 contenido={planDerecho} />

        <section id="dinero" className="dinero relative isolate">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <Image
              src="/landing/derecho/fondo-financiacion-explosion.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[58%_68%] md:object-[center_68%]"
            />
            <div className="absolute inset-0 bg-[#050c22]/25 max-sm:bg-[#050c22]/55" />
          </div>
          <h2>Matrícula y opciones de financiación</h2>
          <p>Consulta las condiciones del subsidio y las alternativas disponibles para el periodo en el que quieres ingresar.</p>
          <div className="contenedor-dinero">
            <MatriculaSubsidiadaV02 oferta={ofertaDerecho} periodo="Valor de referencia · confirma el periodo con un asesor" />
            <div className="item-dinero flex flex-col justify-center">
              <h3>Organiza el pago de tu matrícula</h3>
              <p>UNIMINUTO anuncia opciones de financiación de hasta el 100 %. Confirma con un asesor los requisitos y las alternativas aplicables a tu caso.</p>
            </div>
          </div>
        </section>

        <BeneficiosV02 tipo="institucion" contenido={beneficiosDerecho} />

        <section className="testimoniales">
          <div className="testimoniales__contenido">
            <h2 className="testimoniales__titulo-seccion">Experiencias de estudiantes</h2>
            <p className="mt-2 text-center text-sm font-semibold text-[#334866]">Vista previa con testimonios ficticios y retratos generados.</p>
            <TestimoniosV02 testimonios={testimoniosDerecho} />
          </div>
        </section>

        <FormacionAdicional />
      </main>
      <footer className="footer">
        <div className="footer__franja"><img src="/landing/logo-uniminuto.png" className="footer__logo" alt="UNIMINUTO" /></div>
        <div className="footer__copy">
          <p className="footer__texto-copy">Corporación Universitaria Minuto de Dios · UNIMINUTO<br />Institución de Educación Superior sujeta a inspección y vigilancia por el Ministerio de Educación Nacional.</p>
        </div>
      </footer>
      <AccionesFlotantesV02 />
    </div>
  );
}
