# Auditoría narrativa de Derecho

La variante `/derecho/narrative` explora si un ejemplo cotidiano ayuda al aspirante a entender qué aprendería en Derecho y qué tendría que organizar antes de inscribirse. La asesoría es una vista previa con campos deshabilitados.

## Diagnóstico

En `/derecho`, el banner, la oferta y el formulario comparten la primera pantalla. Esto hace visible la asesoría, pero deja para después la explicación de cómo se aplica lo aprendido. `/derecho/historia` ya presenta un recorrido de transformación. La nueva variante concentra ese recorrido en un solo desacuerdo, lo retoma en el cierre y deja el plan de estudios a un clic desde el inicio.

El prototipo usa Next.js, React, TypeScript y Tailwind, con tipografía Montserrat y los colores azul oscuro y amarillo de la campaña. Se reutilizan el componente académico, la vista previa de asesoría y las imágenes de Derecho. El diagnóstico es una revisión de estructura y contenido. Las capturas de Clarity del repositorio corresponden a Gerencia de Proyectos. El tráfico, los puntos de abandono y las conversiones de Derecho quedan por medir.

## Quién protagoniza la historia

El aspirante quiere entender cómo se resuelve un desacuerdo y qué supone formarse como abogado o abogada. Antes de avanzar, necesita revisar si puede compaginar diez semestres con sus responsabilidades y cómo pagaría el programa. También puede estar comparando opciones presenciales, otros programas virtuales o aplazar sus estudios. Estas son hipótesis de diseño sobre sus motivaciones y barreras.

El progreso que propone la página es pasar de escuchar dos versiones distintas de un acuerdo a ordenar lo ocurrido, identificar qué reglas aplican y explicar opciones con claridad. La información que ayuda a decidir incluye el plan, la modalidad, los requisitos, el registro y las condiciones de pago.

## Etapas del recorrido

| Etapa | Aplicación en la página |
| --- | --- |
| YOU · Identificación | El inicio identifica Derecho virtual y muestra qué capacidad puede desarrollar el aspirante. |
| NEED · Necesidad | Dos personas interpretan de manera diferente un acuerdo. El caso está identificado como ficticio. |
| GO · Solución | El pregrado se presenta como el camino para aprender a revisar hechos, entender normas y explicar alternativas. |
| SEARCH · Exploración | El caso se divide en tres pasos. El panel académico permite explorar el plan, los requisitos y la ruta de admisión. |
| FIND · Evidencia | Las asignaturas, el consultorio jurídico y los datos del registro dan contexto a lo que se ofrece. |
| TAKE · Costos y esfuerzo | Un bloque reúne el tiempo de estudio, los documentos, la matrícula de referencia y la financiación sujeta a requisitos. |
| RETURN · Acción | Los enlaces llevan al plan, a los requisitos o a la vista previa de asesoría, según lo que quiera resolver el aspirante. |
| CHANGE · Transformación | El cierre vuelve al desacuerdo y muestra cómo el aspirante podría ayudar a las partes a entender sus opciones. |

## Decisiones de contenido y diseño

- Textos breves, títulos orientados a acciones y listas para los pasos del caso y las dudas de ingreso. Los términos propios del programa se conservan en el plan de estudios.
- Botón principal del inicio dedicado a explorar el programa. La asesoría aparece como enlace secundario en el inicio y se explica al final del recorrido.
- Una columna en móvil y dos donde hay espacio para leer con comodidad. El contraste entre bloques, el foco visible, el enlace para saltar al contenido y la preferencia de movimiento reducido facilitan la navegación.
- La matrícula de **$2.882.700** es el valor de referencia del prototipo. El valor del periodo y la financiación de hasta el 100 % requieren confirmación. Los datos académicos se toman de la [configuración de Derecho](../../prototipo-gerencia-proyectos/app/derecho/contenido.ts). La mención de Alta Calidad corresponde a la sede Bogotá.

## Implementación y verificación

La [nueva ruta](../../prototipo-gerencia-proyectos/app/derecho/narrative/page.tsx) compone el recorrido con los componentes existentes de programa y asesoría. La [hoja local](../../prototipo-gerencia-proyectos/app/derecho/narrative/narrative.css) aplica la preferencia de movimiento reducido a esta variante. La página se prerenderiza y declara `noindex, nofollow` durante la prueba. El alcance técnico comprende estos dos archivos y esta auditoría. La vista previa conserva la configuración del formulario compartido. La variante prescinde de analítica y de integraciones nuevas.

- `npm.cmd run build` y `npm.cmd run typecheck` pasaron.
- En Chrome se revisó el diseño en escritorio y móvil. A 320, 390 y 1440 px se comprobó el ancho sin desbordamiento, la imagen principal, el enlace para saltar al contenido, las anclas académicas, el cambio de pestaña con teclado, el ajuste de movimiento reducido y la ausencia de errores de consola durante el recorrido comprobado.
- La revisión de accesibilidad es parcial. El rendimiento de campo y las conversiones quedan sin medir. La verificación excluyó toda interacción de captación y no se enviaron leads.

## Hipótesis de comparación

Una lectura rápida de ambas versiones podría mostrar si el aspirante identifica con más facilidad el programa, las capacidades que desarrollaría y los requisitos. Para una futura prueba A/B, usar `/derecho` como control y `/derecho/narrative` como variante con tráfico comparable y definir de antemano la duración, el criterio de éxito y el tamaño de muestra. Si se habilita la captación, medir solicitudes confirmadas por visita y revisar por separado la proporción de solicitudes calificadas. Los clics en el plan y los requisitos sirven para entender el recorrido, con independencia de la tasa de conversión.
