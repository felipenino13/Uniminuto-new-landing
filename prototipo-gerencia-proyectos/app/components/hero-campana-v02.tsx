import Image from "next/image";
import { anchoContenidoV02, CabeceraProgramaV02, FichaProgramaV02, NavegacionV02, type OfertaV02 } from "./contenido-v02";
import { Formulario } from "./formulario";

type HeroCampanaProps = {
  oferta?: OfertaV02;
  imagen: { src: string; encuadre: string };
};

export function HeroCampanaV02({ oferta, imagen }: HeroCampanaProps) {
  return (
    <>
      <section id="banner-v02" className="seccion-banner cabecera-campana relative isolate">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden overflow-hidden min-[1200px]:block"
        >
          <div className={`absolute left-[52.5%] ${imagen.encuadre}`}>
            <Image src={imagen.src} alt="" fill unoptimized />
          </div>
          <div className="absolute inset-0 [background:linear-gradient(90deg,#050c22e8,#050c22d6_34%,transparent_51%,transparent_66%,#050c225e),linear-gradient(180deg,#050c22b8,transparent_21%,transparent_82%,#050c2270)]" />
        </div>
        <nav id="inicio" tabIndex={-1} className="navbar relative z-30" aria-label="Navegación del programa">
          <div className={`contenedor-nav ${anchoContenidoV02}`}>
            <img className="logoUNI min-[1200px]:w-[245px] min-[1400px]:w-[339px]" src="/landing/logo-uniminuto.png" alt="UNIMINUTO" />
            <NavegacionV02 />
          </div>
        </nav>
        <div className={`contenido-banner relative pb-8 max-[800px]:pt-6 min-[801px]:gap-5 min-[1200px]:grid min-[1200px]:grid-cols-[minmax(0,1.32fr)_minmax(0,0.7fr)_minmax(0,1fr)] min-[1200px]:pt-12 min-[1200px]:pb-14 ${anchoContenidoV02}`}>
          <CabeceraProgramaV02 oferta={oferta} mostrarSello />
          <div id="formPrograma" tabIndex={-1} className="columna-derecha-banner scroll-mt-5 shadow-[0_16px_48px_#020817b0] ring-1 ring-blue-200/25 min-[1200px]:col-start-3 min-[1200px]:w-full min-[1200px]:min-w-0">
            <div className="contenedor-formulario-embebido">
              <div className="wrapper-formulario-externo">
                <p className="bg-[#e7effb] px-5 py-2 text-sm text-[#212844]">Vista previa del formulario de asesoría.</p>
                <Formulario />
              </div>
            </div>
          </div>
        </div>
        <FichaProgramaV02 oferta={oferta} integrada />
      </section>
      <div className="bg-[#ffdd33] px-5 py-3 text-center text-sm font-bold text-[#09152e]">
        ¡NO DEJES PASAR ESTA OPORTUNIDAD,{" "}
        <a href="#formPrograma" className="underline underline-offset-4">
          INSCRÍBETE HOY Y DA UN PASO HACIA EL FUTURO!
        </a>
      </div>
    </>
  );
}
