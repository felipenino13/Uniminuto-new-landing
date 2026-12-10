import type { Metadata } from "next";
import Image from "next/image";
import { Formulario } from "../../components/formulario";
import { ProgramaV02 } from "../../components/programa-v02";
import { imagenPerfil, ofertaDerecho, planDerecho } from "../contenido";
import "./narrative.css";

export const metadata: Metadata = {
  title: "Derecho virtual | Aprende a orientar en un conflicto | UNIMINUTO",
  description: "Explora qué puedes aprender en el pregrado virtual en Derecho de UNIMINUTO, su plan de estudios y las opciones de financiación.",
  robots: { index: false, follow: false },
};

const contenedor = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";
const titulo = "text-[clamp(1.75rem,3.5vw,3.1rem)] leading-[1.12] font-extrabold tracking-tight text-balance";
const foco = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#358afa]";
const boton = `inline-flex min-h-11 items-center justify-center rounded-md bg-[#ffdd33] px-4 py-2.5 text-center text-sm font-bold text-[#09152e] hover:bg-[#ffe677] ${foco}`;
const enlace = `inline-flex min-h-11 items-center py-2 text-sm font-semibold underline underline-offset-4 ${foco}`;

const pasosDelCaso = [
  {
    titulo: "Aclara lo que pasó",
    texto: "Escucha a las dos personas y revisa el acuerdo, los mensajes y las fechas.",
  },
  {
    titulo: "Identifica qué normas pueden aplicar",
    texto: "Relaciona lo que encontraste con las reglas del caso y explica por qué importan.",
  },
  {
    titulo: "Explica las opciones",
    texto: "Compara qué podría pasar si las partes llegan a un acuerdo o si necesitan otra vía.",
  },
];

export default function DerechoNarrative() {
  return (
    <div className="derecho-narrative landing-v02 bg-white text-[#09152e]">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:p-3">
        Ir al contenido
      </a>
      <header id="inicio" className="border-b border-white/20 bg-[#050c22] text-white">
        <div className={`${contenedor} flex min-h-20 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2`}>
          <Image
            src="/landing/logo-uniminuto.png"
            alt="UNIMINUTO Virtual"
            width={380}
            height={114}
            sizes="(min-width: 640px) 240px, (min-width: 375px) 176px, 128px"
            className="h-auto w-32 min-[375px]:w-44 sm:w-60"
          />
          <nav aria-label="Navegación del programa" className="hidden items-center gap-5 md:flex">
            <a href="#recorrido" className={enlace}>Qué aprenderás</a>
            <a href="#plan-de-estudios" className={enlace}>Plan de estudios</a>
            <a href="#costos" className={enlace}>Costos y financiación</a>
          </nav>
          <a href="#formPrograma" className={boton}>Ver asesoría</a>
        </div>
      </header>

      <main id="contenido" tabIndex={-1}>
        <section aria-labelledby="titulo-derecho" className="bg-[#050c22] text-white">
          <div className={`${contenedor} grid items-center gap-8 pt-10 pb-9 sm:py-14 lg:grid-cols-[1fr_0.95fr] lg:gap-14`}>
            <div>
              <p className="mb-3 text-sm font-bold text-[#ffdd33]">Pregrado virtual en Derecho</p>
              <h1 id="titulo-derecho" className="max-w-[18ch] text-[clamp(2.15rem,5vw,4.1rem)] leading-[1.06] font-extrabold tracking-[-0.04em] text-balance">
                Aprende a orientar a otros <span className="text-[#ffdd33]">en un conflicto</span>
              </h1>
              <p className="mt-5 max-w-[49ch] leading-relaxed text-blue-100 sm:text-lg">
                Aprende a entender qué pasó, revisar qué normas aplican y explicar qué puede hacer cada persona.
                Estudia Derecho en UNIMINUTO, en modalidad 100 % virtual.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a href="#plan-de-estudios" className={boton}>Explorar el programa</a>
                <a href="#formPrograma" className={enlace}>Ver asesoría</a>
              </div>
            </div>
            <div className="relative aspect-[16/11] overflow-hidden rounded-md border border-white/15">
              <Image
                src={imagenPerfil}
                alt="Dos personas revisan juntas los documentos de un caso."
                fill
                loading="eager"
                sizes="(min-width: 1200px) 530px, (min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="border-t border-white/20">
            <dl className={`${contenedor} grid grid-cols-2 gap-x-4 gap-y-5 py-5 sm:grid-cols-4`}>
              <div><dt className="text-xs text-blue-100">Modalidad</dt><dd className="mt-1 font-bold">100 % virtual</dd></div>
              <div><dt className="text-xs text-blue-100">Duración</dt><dd className="mt-1 font-bold">{ofertaDerecho.duracion} semestres</dd></div>
              <div><dt className="text-xs text-blue-100">Título</dt><dd className="mt-1 font-bold">Abogado o abogada</dd></div>
              <div><dt className="text-xs text-blue-100">Registro</dt><dd className="mt-1 font-bold">SNIES {ofertaDerecho.snies}</dd></div>
            </dl>
          </div>
        </section>

        <section id="recorrido" aria-labelledby="titulo-caso" className="scroll-mt-4 bg-[#f1f6ff] py-12 sm:py-18">
          <div className={`${contenedor} grid gap-7 lg:grid-cols-[0.8fr_1fr] lg:gap-14`}>
            <div>
              <h2 id="titulo-caso" className={titulo}>Dos personas, un acuerdo que entienden distinto</h2>
              <p className="mt-4 max-w-[48ch] leading-relaxed text-[#334866]">
                Una persona cree que cumplió lo acordado. La otra dice que falta una entrega.
                Este caso ficticio muestra cómo podrías empezar a entender el desacuerdo.
              </p>
            </div>
            <ol className="list-decimal divide-y divide-[#cbdcf2] pl-6 marker:font-bold marker:text-[#114fa9]">
              {pasosDelCaso.map(({ titulo, texto }) => (
                <li key={titulo} className="py-4 pl-2 first:pt-0 last:pb-0">
                  <h3 className="text-lg leading-snug font-extrabold">{titulo}</h3>
                  <p className="mt-1 max-w-[57ch] text-sm leading-relaxed text-[#334866]">{texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ProgramaV02 contenido={planDerecho} />

        <section aria-labelledby="titulo-practica" className="border-y border-[#cbdcf2] bg-[#f6f9ff] py-12 sm:py-16">
          <div className={`${contenedor} grid gap-7 lg:grid-cols-[1fr_0.85fr] lg:gap-14`}>
            <div>
              <h2 id="titulo-practica" className={titulo}>Practica cómo defender una idea</h2>
              <p className="mt-4 max-w-[54ch] leading-relaxed text-[#334866]">
                El plan incluye Argumentación Jurídica, Negociación y Resolución de Conflictos, y Consultorio Jurídico.
                Puedes ver en qué parte del programa se trabajan estas habilidades.
              </p>
              <a href="#plan-de-estudios" className={`${enlace} mt-2 text-[#114fa9]`}>Revisar el plan de estudios</a>
            </div>
            <div className="border-l-4 border-[#114fa9] pl-5">
              <h3 className="text-lg font-extrabold">Registro del programa</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334866]">
                SNIES {ofertaDerecho.snies} · {ofertaDerecho.creditos} créditos.<br />
                Resolución {ofertaDerecho.resolucion}. Vigencia de {ofertaDerecho.vigencia}.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#334866]">
                UNIMINUTO Virtual hace parte de la sede Bogotá, acreditada en Alta Calidad.
              </p>
            </div>
          </div>
        </section>

        <section id="costos" aria-labelledby="titulo-costos" className="scroll-mt-4 py-12 sm:py-18">
          <div className={`${contenedor} grid items-start gap-8 lg:grid-cols-[1fr_0.85fr] lg:gap-14`}>
            <div>
              <h2 id="titulo-costos" className={titulo}>Organiza tu tiempo y tu presupuesto</h2>
              <ul className="mt-4 max-w-[52ch] list-disc space-y-3 pl-5 leading-relaxed text-[#334866] marker:text-[#114fa9]">
                <li>Reserva tiempo para leer, estudiar casos y participar en las actividades del programa.</li>
                <li>Confirma con un asesor el costo del periodo, el subsidio y las opciones de financiación.</li>
                <li>Revisa los documentos de ingreso antes de iniciar tu solicitud.</li>
              </ul>
              <a href="#requisitos-admision" className={`${enlace} mt-3 text-[#114fa9]`}>Ver requisitos de admisión</a>
            </div>
            <aside aria-labelledby="titulo-matricula" className="border border-[#e9c846] bg-[#fff4ba] p-5 sm:p-7">
              <h3 id="titulo-matricula" className="font-extrabold">Matrícula con subsidio</h3>
              <p className="mt-1 text-[clamp(1.9rem,4.2vw,3rem)] leading-tight font-extrabold tracking-tight tabular-nums">{ofertaDerecho.matricula}</p>
              <p className="mt-2 text-sm leading-relaxed">Valor de referencia. Confirma con un asesor cuánto pagarías en tu periodo de ingreso.</p>
              <p className="mt-4 border-t border-[#d4b54a] pt-4 text-sm leading-relaxed">
                Hay opciones de financiación de hasta el <strong>100 %</strong>, sujetas a requisitos.
              </p>
              <a href="#formPrograma" className={`${enlace} mt-2 text-[#09152e]`}>Consultar financiación</a>
            </aside>
          </div>
        </section>

        <section aria-labelledby="titulo-cierre" className="bg-[#0c1d3e] py-12 text-white sm:py-18">
          <div className={`${contenedor} grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14`}>
            <div>
              <h2 id="titulo-cierre" className={titulo}>Ayuda a otros a decidir con más claridad</h2>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-blue-100">
                Ante un desacuerdo como el del ejemplo, podrás ordenar los hechos, explicar qué alternativas
                tiene cada persona y ayudarla a entender el siguiente paso.
              </p>
              <p className="mt-4 max-w-[52ch] leading-relaxed text-blue-100">
                En una asesoría puedes aclarar tus dudas sobre el programa, los requisitos y cómo organizar el pago.
              </p>
            </div>
            <div id="formPrograma" tabIndex={-1} className="scroll-mt-4">
              <p className="bg-white px-5 py-3 text-sm font-semibold text-[#334866]">
                Vista previa de asesoría. Los campos están deshabilitados.
              </p>
              <Formulario />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#050c22] py-7 text-blue-100">
        <div className={`${contenedor} flex flex-wrap items-center justify-between gap-4 text-sm`}>
          <div>
            <p className="font-bold">Corporación Universitaria Minuto de Dios · UNIMINUTO</p>
            <p className="mt-1">Institución de Educación Superior sujeta a inspección y vigilancia por el Ministerio de Educación Nacional.</p>
          </div>
          <a href="#inicio" className={enlace}>Volver arriba</a>
        </div>
      </footer>
    </div>
  );
}
