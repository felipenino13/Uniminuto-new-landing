const programa = document.querySelector('#plan-de-estudios[aria-labelledby]');
if (programa) {
  const tabs = Array.from(programa.querySelectorAll('[role="tab"]'));
  const destinos = ['plan-de-estudios', 'requisitos-admision', 'linea-tiempo'];

  function activar(indice, actualizarAncla = false) {
    tabs.forEach((tab, posicion) => {
      const seleccionada = posicion === indice;
      tab.setAttribute('aria-selected', String(seleccionada));
      tab.tabIndex = seleccionada ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !seleccionada;
    });

    if (actualizarAncla) {
      history.replaceState(history.state, '', '#' + destinos[indice]);
    }
  }

  function sincronizarAncla() {
    const indice = destinos.indexOf(location.hash.slice(1));
    if (indice !== -1) activar(indice);
  }

  tabs.forEach((tab, indice) => {
    tab.addEventListener('click', () => activar(indice, true));
    tab.addEventListener('keydown', (evento) => {
      const indices = {
        ArrowLeft: (indice + tabs.length - 1) % tabs.length,
        ArrowRight: (indice + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      const siguiente = indices[evento.key];
      if (!Number.isInteger(siguiente)) return;
      evento.preventDefault();
      activar(siguiente, true);
      tabs[siguiente].focus();
    });
  });

  sincronizarAncla();
  window.addEventListener('hashchange', sincronizarAncla);
}

const banner = document.getElementById('banner-v02');
const formulario = document.getElementById('formPrograma');
const botonArriba = document.querySelector('[data-volver-arriba]');
const cta = document.querySelector('[data-cta-movil]');

if (banner && formulario && botonArriba && cta) {
  function actualizarAccesos() {
    botonArriba.hidden = banner.getBoundingClientRect().bottom > 0;
    cta.hidden = formulario.getBoundingClientRect().bottom > 0;
  }

  actualizarAccesos();
  window.addEventListener('scroll', actualizarAccesos, { passive: true });
  window.addEventListener('resize', actualizarAccesos);
  window.addEventListener('load', actualizarAccesos);
  const observador = new ResizeObserver(actualizarAccesos);
  observador.observe(banner);
  observador.observe(formulario);
}
