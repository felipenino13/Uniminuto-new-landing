# Landing de UNIMINUTO Virtual

Prototipo de la Maestría en Gerencia de Proyectos en Next.js (App Router), TypeScript y Tailwind CSS.

| Ruta | Uso |
| --- | --- |
| `/` | Maqueta base de la landing anterior, usada como referencia. |
| `/maestria-en-gerencia-de-proyectos` | Propuesta de rediseño con el visual de «Estudia Ahora», accesos directos y pestañas de información académica. La ruta `/v02` redirige aquí. |

Ambas rutas comparten un formulario de muestra deshabilitado.

## Ejecutar y verificar

Desde la raíz del repositorio, con Node.js 20.9 o superior:

```powershell
cd prototipo-gerencia-proyectos
npm.cmd ci
npm.cmd run dev
```

Abre la [versión base](http://localhost:3000/) o la [landing de la maestría](http://localhost:3000/maestria-en-gerencia-de-proyectos). Para verificar, ejecuta `npm.cmd run build` y luego `npm.cmd run typecheck` desde la carpeta del prototipo.

## Mapa del repositorio

- [Prototipo](prototipo-gerencia-proyectos/README.md) · Guía para ubicar el código y los componentes.
- [Recursos de la aplicación](prototipo-gerencia-proyectos/public/landing/) · Imágenes, fuentes e iconos servidos por la landing.
- [Originales de campaña](key-visual/) · Archivos editables y sus recursos enlazados.
- [Inventario de landings](docs/landings-uniminuto.md) · Referencias de UNIMINUTO.
- [Comparación de estructura](docs/analisis-estructura-landings-uniminuto.md) · Análisis de las landings anterior y nueva.
- [Propuestas de mejora](docs/mejoras.md) y [capturas de Clarity](docs/heatmaps/) · Investigación por dispositivo.
- [AGENTS.md](AGENTS.md) · Convenciones de trabajo y verificación para agentes de IA.
