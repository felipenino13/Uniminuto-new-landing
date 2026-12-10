import type { Metadata } from "next";
import { LandingHistoria } from "../../components/landing-historia";

export const metadata: Metadata = {
  title: "De coordinar tareas a liderar proyectos | UNIMINUTO Virtual",
  description: "Conoce cómo la Maestría en Gerencia de Proyectos puede ayudarte a formular, dirigir y evaluar iniciativas en tu organización.",
  robots: { index: false, follow: false },
};

export default function HistoriaGerenciaDeProyectos() {
  return (
    <LandingHistoria
      banner={{
        programa: "Maestría en Gerencia de Proyectos",
        titulo: "De coordinar tareas a",
        destacado: "liderar proyectos",
        texto: "Si ya coordinas entregas y resuelves imprevistos, da el siguiente paso. Aprende a elegir qué iniciativas priorizar, sustentar las decisiones y medir los resultados.",
        imagen: "/landing/hero-gerencia-key-visual.webp",
      }}
      recorrido={{
        titulo: "Una idea urgente también necesita dirección",
        caso: "Imagina que te encargan implementar una herramienta digital en dos áreas. La fecha está definida, pero cada equipo tiene prioridades distintas y aún falta acordar cómo medir el éxito. Así podrías abordar ese reto con lo que aprendes en la maestría.",
        decisiones: [
          {
            titulo: "Define qué vale la pena resolver",
            texto: "Entrevista a quienes usarían la herramienta, delimita el alcance y define cómo sabrás si la implementación funcionó.",
          },
          {
            titulo: "Sustenta la propuesta",
            texto: "Usa Business Model Canvas y Business Case para comparar alternativas y explicar qué inversión necesita el proyecto.",
          },
          {
            titulo: "Dirige y ajusta la ejecución",
            texto: "Organiza el cronograma, acuerda responsables con las dos áreas y revisa indicadores para decidir qué ajustar durante el piloto.",
          },
        ],
        resultado: "Una propuesta que puedes defender, con alcance, presupuesto estimado, riesgos, responsables y criterios para evaluar si conviene escalar el piloto.",
      }}
      dedicacion="La maestría dura cuatro semestres. Reserva tiempo para estudiar, trabajar en equipo y aplicar lo aprendido. La modalidad virtual te permite organizar ese esfuerzo desde donde estés."
      financiacion="Explora opciones de corto y largo plazo con Cooperativa Minuto de Dios y Fincomercio, sujetas a las condiciones de cada aliado."
      transformacion={{
        titulo: "Vuelves al trabajo con criterio para decidir",
        texto: "Ante ese mismo proyecto, puedes proponer un piloto, explicar a ambas áreas qué se espera de ellas y acordar cómo evaluar el costo, la adopción y los tiempos.",
        cierre: "Al cierre, tendrás criterios para sustentar si conviene ampliar la solución, ajustarla o detenerla.",
        imagen: "/landing/perfil-gerencia-v02.png",
        alt: "Una gerente revisa los avances de un proyecto con su equipo.",
      }}
    />
  );
}
