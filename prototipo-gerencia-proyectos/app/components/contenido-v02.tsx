import Image from "next/image";

export const anchoContenidoV02 = "w-full max-w-[1520px] px-5 min-[1200px]:px-8";

const enlaces = [
  { href: "#lo-que-seras", texto: "Perfil de egreso" },
  { href: "#plan-de-estudios", texto: "Plan de estudios" },
  { href: "#linea-tiempo", texto: "Proceso de inscripción" },
  { href: "#por-que-uniminuto", texto: "¿Por qué UNIMINUTO?" },
];

const programa = {
  nombre: "Gerencia de Proyectos",
  duracion: 4,
  creditos: 42,
  snies: "118026",
  matricula: "$5.801.700",
  precioOficial: "$7.583.800",
  subsidio: "23,5 %",
  nivel: "Maestría en",
  resolucion: "11548 del 11/06/2025",
  vigencia: "7 años",
};

export type OfertaV02 = Omit<typeof programa, "subsidio"> & { subsidio?: string };

export function FichaProgramaV02({ oferta = programa, integrada = false }: { oferta?: OfertaV02; integrada?: boolean }) {
  const fichaDelPrograma = [
    { etiqueta: "Créditos académicos", cifra: oferta.creditos, valor: "créditos académicos" },
    { etiqueta: "Duración", cifra: oferta.duracion, valor: "semestres de duración" },
    {
      etiqueta: "Código SNIES",
      valor: `SNIES ${oferta.snies}`,
      detalle: [
        `Resolución ${oferta.resolucion}`,
        `Vigencia del registro: ${oferta.vigencia}`,
      ],
    },
  ];
  return <FichaAcademica datos={fichaDelPrograma} integrada={integrada} />;
}

export function MatriculaSubsidiadaV02({ oferta = programa, periodo = "Por periodo académico" }: { oferta?: OfertaV02; periodo?: string }) {
  return (
    <article className="flex min-w-0 flex-col items-center justify-center superficie-campana rounded-2xl border border-[#ffe986] bg-linear-to-br from-[#ffe45b] to-[#ffc928] px-4 py-6 text-center text-[#09152e] shadow-[0_12px_30px_#02081750] sm:px-5">
      {oferta.subsidio && <p className="rounded-full bg-[#09152e]/10 px-3 py-1 text-xs font-bold tracking-wide uppercase">
        Subsidio del {oferta.subsidio}
      </p>}
      <h3 className="mt-3 text-base leading-tight font-bold">
        Matrícula con subsidio
      </h3>
      <p className="mt-1 text-[clamp(1.75rem,3vw,2.75rem)] leading-none font-extrabold tracking-tight tabular-nums">
        {oferta.matricula}
      </p>
      {periodo && <p className="mt-1 text-xs font-medium">{periodo}</p>}
      <p className="mt-3 text-sm leading-snug">
        Valor oficial: <s className="font-semibold">{oferta.precioOficial}</s>
      </p>
      <a href="#formPrograma" className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#09152e] px-4 py-2 text-sm font-bold text-white hover:bg-[#17355c]">
        Solicitar información
      </a>
      <p className="mt-2 text-xs leading-snug">
        Subsidio sujeto a condiciones de UNIMINUTO.
      </p>
    </article>
  );
}

function FichaAcademica({ datos, integrada }: { datos: { etiqueta: string; cifra?: number; valor: string; detalle?: string[] }[]; integrada: boolean }) {
  return (
    <section
      aria-label="Información general del programa"
      className={integrada ? "relative px-5 pb-7 text-white sm:pb-10" : "border-b border-[#cbdcf2] bg-white py-7 text-[#09152e] sm:py-9"}
    >
      <dl className={integrada ? "mx-auto grid max-w-[960px] gap-3 md:grid-cols-3 md:gap-4" : `mx-auto grid gap-y-3 md:grid-cols-3 ${anchoContenidoV02}`}>
        {datos.map(({ etiqueta, cifra, valor, detalle }) => (
          <div
            key={etiqueta}
            className={integrada ? "border-t border-r border-blue-100/45 bg-[#050c22]/80 px-4 py-3 backdrop-blur-sm" : "border-[#cbdcf2] max-md:not-first:border-t max-md:not-first:pt-3 md:not-first:border-l md:not-first:pl-3 lg:not-first:pl-4"}
          >
            <dt className="sr-only">{etiqueta}</dt>
            <dd className="flex h-full flex-col justify-center gap-2 text-sm font-bold">
              <span className="flex items-baseline gap-2">
                {cifra && (
                  <span className={`text-4xl leading-none font-extrabold tracking-tight tabular-nums lg:text-5xl ${integrada ? "text-white" : "text-[#114fa9]"}`}>
                    {cifra}
                  </span>
                )}{" "}
                <span>{valor}</span>
              </span>
              {detalle && (
                <div className={`space-y-1 text-xs leading-relaxed font-normal ${integrada ? "text-blue-100" : "text-[#334866]"}`}>
                  {detalle.map((linea) => <p key={linea}>{linea}</p>)}
                </div>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function CabeceraProgramaV02({ oferta = programa, mostrarSello = false }: { oferta?: OfertaV02; mostrarSello?: boolean }) {
  return (
    <div className="columna-izquierda-banner ml-0 max-[800px]:pb-6 min-[1200px]:w-full min-[1200px]:max-w-[26rem] min-[1200px]:min-w-0 min-[1200px]:pb-0">
      {mostrarSello && (
        <img src="/landing/sello-estudia-ahora.svg" alt="Estudia Ahora" width={686} height={414} className="mb-2 hidden h-auto w-40 min-[1200px]:block" />
      )}
      <h1>
        <span className="block text-base font-semibold text-blue-100 sm:text-xl">
          {oferta.nivel}
        </span>{" "}
        <span className="mt-1 block text-[clamp(1.85rem,5.75vw,3.75rem)] leading-[1.06] font-extrabold tracking-[-0.045em] text-white min-[801px]:text-[clamp(2.5rem,3.6vw,3.75rem)]">
          {oferta.nombre}
        </span>
      </h1>
      <p className="mt-3 flex w-fit items-center gap-1.5 rounded-full border border-blue-200/25 bg-blue-100/8 px-2 py-1 text-xs font-semibold text-blue-50 min-[410px]:px-2.5">
        <i className="fas fa-laptop text-blue-200" aria-hidden="true" />
        100 % virtual
      </p>
      <div className="mt-5 mb-4">
        <p className="text-sm font-semibold">Matrícula con subsidio</p>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[28px] leading-tight font-bold text-white">
            {oferta.matricula}
          </span>
          {oferta.subsidio && <span className="rounded bg-[#d5002d] px-2 py-0.5 text-sm font-bold whitespace-nowrap text-white">
            <span className="sr-only">Subsidio del </span>
            <span aria-hidden="true">−</span>
            {oferta.subsidio}
          </span>}
        </p>
        <p className="mt-1 text-sm text-white/70">
          <span className="sr-only">Antes del subsidio: </span>
          <s>{oferta.precioOficial}</s>
        </p>
      </div>

      <AccesosV02 />
    </div>
  );
}

type BeneficioV02 = { icono: string; titulo: string; texto: string; destacado?: string };

const beneficios = {
  institucion: {
    id: "por-que-uniminuto",
    titulo: "¿Por qué UNIMINUTO?",
    items: [
      {
        icono: "trophy",
        titulo: "Estudias con calidad",
        texto:
          "Te formas en UNIMINUTO Virtual, parte de la sede Bogotá acreditada en Alta Calidad.",
      },
      {
        icono: "laptop",
        titulo: "Tienes apoyo para avanzar",
        texto: "Cuentas con consejeros académicos, laboratorios y simuladores durante tu formación.",
      },
      {
        icono: "network-wired",
        titulo: "Aprendes con retos reales",
        texto:
          "Aplica lo aprendido a proyectos reales desde el primer día.",
      },
      {
        icono: "trophy",
        titulo: "Te sumas a una comunidad con historias",
        texto:
          "Más de 100.000 graduados forman parte de la historia de UNIMINUTO; tu camino empieza aquí.",
      },
    ],
  },
  programa: {
    id: "beneficios-del-programa",
    titulo: "Lo que aprenderás",
    items: [
      {
        icono: "bullseye",
        titulo: "Formula proyectos viables",
        texto:
          "Convierte necesidades y oportunidades en iniciativas con propósito y objetivos claros.",
      },
      {
        icono: "chart-line",
        titulo: "Sustenta el valor de tus iniciativas",
        texto:
          "Usa herramientas como Business Model Canvas y Business Case para estructurar propuestas y respaldar decisiones.",
      },
      {
        icono: "network-wired",
        titulo: "Dirige proyectos de principio a fin",
        texto:
          "Aplica metodologías reconocidas internacionalmente para planear, ejecutar y evaluar iniciativas con resultados medibles.",
      },
      {
        icono: "book",
        titulo: "Prepárate para presentar el examen del PMI",
        texto:
          "Desarrolla habilidades y herramientas de gestión de proyectos; la maestría no otorga la certificación del Project Management Institute (PMI).",
      },
    ],
  },
};

function EnlacesDelMenu() {
  return enlaces.map(({ href, texto }) => (
    <li key={href}>
      <a
        className="flex min-h-11 items-center px-2 text-sm font-medium text-white hover:underline"
        href={href}
      >
        {texto}
      </a>
    </li>
  ));
}

export function NavegacionV02() {
  return (
    <>
      <ul className="ml-auto hidden list-none items-center gap-2 min-[1200px]:flex">
        <EnlacesDelMenu />
        <li>
          <a href="#formPrograma" className="inline-flex min-h-10 items-center rounded-md border border-blue-200/35 px-3 text-sm font-semibold text-white hover:border-blue-100 hover:bg-blue-200/10">
            Solicitar información
          </a>
        </li>
      </ul>
      <details className="relative z-10 text-white min-[1200px]:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-md border border-white/40 px-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
          Menú
        </summary>
        <ul className="absolute top-full right-0 mt-2 w-57 list-none rounded-md border border-white/30 bg-[#182643] p-2 shadow-lg">
          <EnlacesDelMenu />
        </ul>
      </details>
    </>
  );
}

function AccesosV02() {
  return (
    <div className="max-w-xl text-sm">
      <a
        href="#formPrograma"
        className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#ffdd33] px-4 font-bold text-[#07142e] shadow-[0_6px_24px_#ffdd3330] hover:bg-[#ffe677]"
      >
        Solicitar información
      </a>
    </div>
  );
}

export function BeneficiosV02({ tipo, contenido, titulo }: { tipo: keyof typeof beneficios; contenido?: BeneficioV02[]; titulo?: string }) {
  const { id, titulo: tituloPredeterminado, items } = beneficios[tipo];
  const encabezado = titulo ?? tituloPredeterminado;
  const lista: BeneficioV02[] = contenido ?? items;
  const institucional = tipo === "institucion";

  return (
    <section
      id={id}
      tabIndex={-1}
      className="beneficios-campana scroll-mt-5"
    >
      <div className="mx-auto max-w-[1100px]">
        {institucional ? (
          <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
            <div className="min-w-0">
              <h2>{encabezado}</h2>
              <ul className="mt-7 grid list-none gap-x-9 gap-y-9 sm:grid-cols-2 lg:mt-9 lg:gap-x-10 lg:gap-y-10">
                {lista.map(({ titulo, texto, destacado }) => (
                  <li key={titulo} className="min-w-0 border-t border-[#cbdcf2] pt-3">
                    <h3>
                      {destacado && <span className="mb-1 block text-sm font-semibold text-[#334866]">{titulo}</span>}
                      <span className="block text-[clamp(1.375rem,2.2vw,1.75rem)] leading-[1.1] font-extrabold tracking-tight text-black [overflow-wrap:anywhere]">
                        {destacado ?? titulo}
                      </span>
                    </h3>
                    <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-[#334866]">{texto}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="imagen-institucional-campana relative aspect-[1488/1057]">
              <Image
                src="/landing/estudio-virtual-silueta-05.png"
                alt="Una estudiante sigue una clase desde su portátil con un cuaderno abierto."
                fill
                sizes="(min-width: 1644px) 746px, (min-width: 1164px) calc(50vw - 76px), (min-width: 1140px) 506px, (min-width: 1024px) 46vw, 95vw"
                className="object-contain"
              />
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-center">{encabezado}</h2>
            <ul className="mt-7 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {lista.map(({ icono, titulo, texto }) => (
                <li
                  key={titulo}
                  className="ventaja-campana flex flex-col items-start gap-4 p-5 lg:p-6"
                >
                  <i className={`fas fa-${icono} text-2xl text-[#114fa9]`} aria-hidden="true" />
                  <div>
                    <h3 className="text-lg leading-snug font-extrabold text-[#114fa9]">{titulo}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#334866]">{texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
