/* Guarda los cambios en este navegador y permite bajar archivos fuera de Claude.
   Lo publicado sale de datos.js; lo que edites aquí solo lo ves tú hasta que lo reemplaces. */
(() => {
  const CLAVE = 'bitacora-nutre-frios';
  const base = window.DATOS || {};
  const huella = JSON.stringify(base);
  let datos = JSON.parse(huella);
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE));
    // Si datos.js cambió desde la última edición, manda datos.js
    if (g && g.huella === huella) datos = g.datos;
  } catch {}

  const oyentes = {};
  const foto = c => ({ docs: Object.entries(datos[c] || {}).map(([id, v]) => ({ id, data: () => ({ ...v }) })) });
  const cambia = c => {
    localStorage.setItem(CLAVE, JSON.stringify({ huella, datos }));
    (oyentes[c] || []).forEach(f => f(foto(c)));
  };
  const aplica = async (c, fn) => {
    const antes = JSON.stringify(datos);
    datos[c] ??= {};
    fn(datos[c]);
    try { cambia(c); } catch (e) { datos = JSON.parse(antes); throw e; }
  };

  const db = {
    collection: c => ({ onSnapshot(f) { (oyentes[c] ??= []).push(f); f(foto(c)); } }),
    doc(ruta) {
      const [c, id] = ruta.split('/');
      return {
        set: v => aplica(c, d => { d[id] = v; }),
        update: v => aplica(c, d => { d[id] = { ...d[id], ...v }; }),
        delete: () => aplica(c, d => { delete d[id]; })
      };
    }
  };

  const downloads = {
    async save({ filename, data }) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([data]));
      a.download = filename;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    }
  };

  window.claude = { use: async n => ({ db, downloads })[n] || null };

  document.getElementById('exp').onclick = () => downloads.save({
    filename: 'datos.js',
    data: '/* Contenido de la Bitácora y de Informes. */\nwindow.DATOS = ' + JSON.stringify(datos, null, 2) + ';\n'
  });
})();
