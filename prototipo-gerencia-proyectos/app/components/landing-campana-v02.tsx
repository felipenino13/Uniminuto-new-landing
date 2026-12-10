import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import { AccionesFlotantesV02 } from "./acciones-flotantes-v02";
import { BeneficiosV02, MatriculaSubsidiadaV02 } from "./contenido-v02";
import { FormacionAdicional } from "./formacion-adicional";
import { HeroCampanaV02 } from "./hero-campana-v02";
import { ProgramaV02 } from "./programa-v02";
import { TestimoniosV02 } from "./testimonios-v02";

type LandingCampanaProps = {
  hero: ComponentProps<typeof HeroCampanaV02>;
  perfil: {
    resumen: ReactNode;
    texto: ReactNode;
    fondo: string;
    fondoOscuro?: boolean;
    imagen: string;
    alt: string;
  };
  aprendizajes?: ComponentProps<typeof BeneficiosV02>["contenido"];
  tituloAprendizajes?: string;
  plan?: ComponentProps<typeof ProgramaV02>["contenido"];
  financiacion: ComponentProps<typeof MatriculaSubsidiadaV02> & {
    encabezado: string;
    resumen?: string;
    titulo: ReactNode;
    texto: ReactNode;
    aliados?: { logo: string; nombre: string; ancho: number; alto: number }[];
    beneficios?: string[];
  };
  beneficios?: ComponentProps<typeof BeneficiosV02>["contenido"];
  tituloBeneficios?: string;
  testimonios: ComponentProps<typeof TestimoniosV02>["testimonios"];
  tituloTestimonios?: string;
  notaTestimonios: string;
};

export function LandingCampanaV02({
  hero,
  perfil,
  aprendizajes,
  tituloAprendizajes,
  plan,
  financiacion,
  beneficios,
  tituloBeneficios,
  testimonios,
  tituloTestimonios = "Nuestros estudiantes opinan",
  notaTestimonios,
}: LandingCampanaProps) {
  return (
    <div className="landing-v02">
      <main>
        <HeroCampanaV02 {...hero} />

        <section id="lo-que-seras" className="seccion-lo-que-seras scroll-mt-5">
          <div className="fondo-perfil-campana" data-fondo-oscuro={perfil.fondoOscuro || undefined} aria-hidden="true">
            <Image
              src={perfil.fondo}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[65%_65%] opacity-75 md:object-[center_65%]"
            />
          </div>
          <div className="relative mx-auto grid max-w-[1000px] items-center gap-6 px-5 md:grid-cols-2 md:gap-8">
            <div className="text-left">
              <h2 className="titulo-perfil-campana">Qué podrás hacer al graduarte</h2>
              <p className="mt-3 text-[#d9e8ff]">{perfil.resumen}</p>
              <p className="mt-4 text-base leading-[1.65] text-[#e1edff]">{perfil.texto}</p>
            </div>
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={perfil.imagen}
                alt={perfil.alt}
                fill
                sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1000px) calc(50vw - 36px), 464px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <BeneficiosV02 tipo="programa" contenido={aprendizajes} titulo={tituloAprendizajes} />
        <ProgramaV02 contenido={plan} />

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
          <h2>{financiacion.encabezado}</h2>
          {financiacion.resumen && <p>{financiacion.resumen}</p>}
          <div className="contenedor-dinero">
            <div className="item-dinero flex flex-col justify-center">
              <h3>{financiacion.titulo}</h3>
              <p>{financiacion.texto}</p>
              {financiacion.beneficios && (
                <ul className="mt-4 list-disc space-y-2 border-t border-white/25 pt-4 pl-5 text-sm leading-relaxed text-[#e1edff] marker:text-[#ffdd33]">
                  {financiacion.beneficios.map((beneficio) => <li key={beneficio}>{beneficio}</li>)}
                </ul>
              )}
              {financiacion.aliados && (
                <ul className="mt-4 flex list-none flex-wrap items-center gap-x-7 gap-y-2 sm:gap-x-10" aria-label="Aliados de financiación">
                  {financiacion.aliados.map(({ logo, nombre, ancho, alto }) => (
                    <li key={nombre}>
                      <Image src={logo} alt={nombre} width={ancho} height={alto} sizes="(min-width: 640px) 139px, 121px" className="h-auto w-[7.56rem] sm:w-[8.64rem]" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <MatriculaSubsidiadaV02 oferta={financiacion.oferta} periodo={financiacion.periodo} />
          </div>
        </section>

        <BeneficiosV02 tipo="institucion" contenido={beneficios} titulo={tituloBeneficios} />

        <section className="testimoniales">
          <div className="testimoniales__contenido">
            <h2 className="testimoniales__titulo-seccion">{tituloTestimonios}</h2>
            <p className="mt-2 text-center text-sm font-semibold text-[#334866]">{notaTestimonios}</p>
            <TestimoniosV02 testimonios={testimonios} />
          </div>
        </section>

        <FormacionAdicional />
      </main>
      <footer className="footer">
        <div className="footer__franja">
          <img src="/landing/logo-uniminuto.png" className="footer__logo" alt="UNIMINUTO" />
        </div>
        <div className="footer__copy">
          <p className="footer__texto-copy">
            Todos los derechos Reservados. UNIMINUTO 2020©
            <br />
            Institución de Educación Superior sujeta a inspección y vigilancia por el Ministerio de Educación Nacional
            <br />
            Personería jurídica: Resolución 10345 del 1 de agosto de 1990 MEN
            <br />
            CORPORACIÓN UNIVERSITARIA MINUTO DE DIOS
          </p>
        </div>
      </footer>
      <AccionesFlotantesV02 />
    </div>
  );
}
