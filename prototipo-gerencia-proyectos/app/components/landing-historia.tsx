import Image from "next/image";
import { AccionesFlotantesV02 } from "./acciones-flotantes-v02";
import { FichaProgramaV02, type OfertaV02 } from "./contenido-v02";
import { Formulario } from "./formulario";
import { ProgramaV02, type ContenidoProgramaV02 } from "./programa-v02";

const contenedor = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
const tituloSeccion = "max-w-[22ch] text-[clamp(1.8rem,4vw,3.25rem)] leading-[1.12] font-extrabold tracking-tight text-balance";
const boton = "inline-flex min-h-12 items-center justify-center rounded-md bg-[#ffdd33] px-5 py-2.5 text-center text-sm font-bold text-[#09152e] hover:bg-[#ffe677] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#358afa]";

type HistoriaProps = {
  oferta?: OfertaV02;
  plan?: ContenidoProgramaV02;
  banner: {
    programa: string;
    titulo: string;
    destacado: string;
    texto: string;
    imagen: string;
    encuadre?: string;
  };
  recorrido: {
    titulo: string;
    caso: string;
    decisiones: { titulo: string; texto: string }[];
    resultado: string;
  };
  dedicacion: string | string[];
  financiacion: string;
  transformacion: {
    titulo: string;
    texto: string | string[];
    cierre: string;
    imagen: string;
    alt: string;
  };
};

function TextoHistoria({ contenido, className }: { contenido: string | string[]; className: string }) {
  if (typeof contenido === "string") return <p className={className}>{contenido}</p>;

  return (
    <ul className={`${className} list-disc space-y-2 pl-5`}>
      {contenido.map((punto) => <li key={punto}>{punto}</li>)}
    </ul>
  );
}

export function LandingHistoria({ oferta, plan, banner, recorrido, dedicacion, financiacion, transformacion }: HistoriaProps) {
  return (
    <div className="landing-v02 bg-white text-[#09152e]">
      <header id="inicio" className="border-b border-blue-100/20 bg-[#050c22] text-white">
        <div className={`${contenedor} flex min-h-24 flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3`}>
          <Image
            src="/landing/logo-uniminuto.png"
            alt="UNIMINUTO Virtual"
            width={380}
            height={114}
            sizes="(min-width: 640px) 240px, (min-width: 375px) 176px, 128px"
            className="h-auto w-32 min-[375px]:w-44 sm:w-60"
          />
          <nav aria-label="Navegación del programa" className="hidden gap-6 text-sm font-semibold md:flex">
            <a href="#recorrido" className="hover:underline">Tu recorrido</a>
            <a href="#plan-de-estudios" className="hover:underline">Plan de estudios</a>
            <a href="#inversion" className="hover:underline">Financiación</a>
          </nav>
          <a href="#formPrograma" className="inline-flex min-h-11 items-center rounded-md border border-blue-100/45 px-3 py-2 text-xs font-bold hover:border-white sm:px-4 sm:text-sm">
            Solicitar asesoría
          </a>
        </div>
      </header>

      <main>
        <section id="banner-v02" className="relative isolate overflow-hidden bg-[#050c22] text-white">
          <div className={`${contenedor} grid items-center gap-5 pt-10 pb-8 sm:pt-14 lg:grid-cols-2 lg:gap-9 lg:py-14`}>
            <div>
              <p className="mb-4 text-sm font-bold text-[#ffdd33]">{banner.programa}</p>
              <h1 className="max-w-[17ch] text-[clamp(2.4rem,5.5vw,4.65rem)] leading-[1.04] font-extrabold tracking-[-0.04em] text-balance">
                {banner.titulo} <span className="text-[#ffdd33]">{banner.destacado}</span>
              </h1>
              <p className="mt-5 max-w-[49ch] text-base leading-relaxed text-blue-100 sm:text-lg">
                {banner.texto}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href="#recorrido" className={boton}>Explora tu recorrido</a>
                <a href="#formPrograma" className="py-2 text-sm font-bold underline underline-offset-4">Solicitar asesoría</a>
              </div>
              <p className="mt-6 text-sm font-semibold text-blue-100">Modalidad 100 % virtual</p>
            </div>
            <div className="relative aspect-[4/3] min-w-0 overflow-hidden [mask-image:radial-gradient(ellipse_at_center,#000_46%,transparent_76%)] lg:aspect-square">
              <Image
                src={banner.imagen}
                alt=""
                fill
                loading="eager"
                sizes="(min-width: 1200px) 540px, (min-width: 1024px) 46vw, 92vw"
                className={`object-cover ${banner.encuadre ?? "object-[center_42%]"}`}
              />
            </div>
          </div>
          <FichaProgramaV02 oferta={oferta} integrada />
        </section>

        <section id="recorrido" className="scroll-mt-5 bg-[#f1f6ff] py-14 sm:py-20">
          <div className={contenedor}>
            <div className="grid gap-5 lg:grid-cols-[1fr_0.85fr] lg:items-end lg:gap-12">
              <h2 className={tituloSeccion}>{recorrido.titulo}</h2>
              <p className="max-w-[57ch] text-base leading-relaxed text-[#334866]">
                {recorrido.caso}
              </p>
            </div>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {recorrido.decisiones.map(({ titulo, texto }) => (
                <article key={titulo} className="border-t-4 border-[#ffdd33] bg-white p-5 shadow-[0_12px_28px_#0d306c0b] sm:p-6">
                  <h3 className="text-lg leading-snug font-extrabold">{titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#334866]">{texto}</p>
                </article>
              ))}
            </div>
            <aside className="mt-5 border-l-4 border-[#114fa9] bg-[#e3edfc] px-5 py-4 text-sm leading-relaxed text-[#09152e]">
              <strong>El resultado del ejercicio.</strong> {recorrido.resultado}
            </aside>
          </div>
        </section>

        <ProgramaV02 contenido={plan} />

        <section id="inversion" className="scroll-mt-5 bg-[#0c1d3e] py-14 text-white sm:py-20">
          <div className={`${contenedor} grid gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-center lg:gap-12`}>
            <div>
              <h2 className={tituloSeccion}>Lo que invertirás para dar el paso</h2>
              <TextoHistoria contenido={dedicacion} className="mt-4 max-w-[52ch] leading-relaxed text-blue-100" />
              <p className="mt-4 max-w-[52ch] leading-relaxed text-blue-100">
                En la asesoría podrás consultar el valor de la matrícula, el subsidio aplicable
                a tu periodo de ingreso y las alternativas para pagar tus estudios.
              </p>
            </div>
            <article className="rounded-md bg-[#ffdd33] p-6 text-[#09152e] sm:p-8">
              <h3 className="font-bold">
                <span className="block text-base">Financiación de hasta el</span>{" "}
                <span className="my-1 block text-[clamp(3rem,7vw,5rem)] leading-none font-extrabold tracking-tight tabular-nums">100 %</span>{" "}
                <span className="block text-lg">de tus estudios</span>
              </h3>
              <p className="mt-4 max-w-[40ch] text-sm leading-relaxed">
                {financiacion}
              </p>
              <a href="#formPrograma" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-[#09152e] px-4 py-2 text-center text-sm font-bold text-white hover:bg-[#17355c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#09152e]">
                Consultar opciones de financiación
              </a>
            </article>
          </div>
        </section>

        <section id="transformacion" className="scroll-mt-5 py-14 sm:py-20">
          <div className={`${contenedor} grid items-center gap-7 lg:grid-cols-2 lg:gap-12`}>
            <div>
              <h2 className={tituloSeccion}>{transformacion.titulo}</h2>
              <TextoHistoria contenido={transformacion.texto} className="mt-4 max-w-[57ch] leading-relaxed text-[#334866]" />
              <p className="mt-3 max-w-[57ch] leading-relaxed font-semibold text-[#09152e]">
                {transformacion.cierre}
              </p>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-md">
              <Image
                src={transformacion.imagen}
                alt={transformacion.alt}
                fill
                sizes="(min-width: 1200px) 544px, (min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="bg-[#edf4ff] py-14 sm:py-20">
          <div className={`${contenedor} grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12`}>
            <div>
              <h2 className={tituloSeccion}>Da el primer paso con una asesoría</h2>
              <p className="mt-4 max-w-[49ch] leading-relaxed text-[#334866]">
                Resuelve tus dudas sobre el programa, la matrícula y el proceso de admisión.
              </p>
            </div>
            <div id="formPrograma" tabIndex={-1} className="scroll-mt-5">
              <p className="rounded-t-md bg-white px-5 py-2.5 text-sm text-[#334866]">Vista previa del formulario de asesoría.</p>
              <Formulario />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#050c22] py-8 text-blue-100">
        <div className={`${contenedor} text-sm leading-relaxed`}>
          <p className="font-bold">Corporación Universitaria Minuto de Dios · UNIMINUTO</p>
          <p>Institución de Educación Superior sujeta a inspección y vigilancia por el Ministerio de Educación Nacional.</p>
          <p>Personería jurídica: Resolución 10345 del 1 de agosto de 1990 MEN.</p>
        </div>
      </footer>
      <AccionesFlotantesV02 />
    </div>
  );
}
