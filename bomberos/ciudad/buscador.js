/* ==========================================================
   Bomberos por ciudad · lógica de la página
   Datos: municipios.js (todos los municipios del DANE) y
   fuentes.js (los que Mónaco ya investigó, por código DANE).
   Un municipio que no está en fuentes.js sale con la guía general.
   ========================================================== */
(function () {
  "use strict";

  var M = window.MUNICIPIOS || {};
  var F = window.FUENTES || {};

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function normal(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }

  /* ---------- Índice de municipios ---------- */
  var deps = Object.keys(M).map(function (k) { return { cod: k, n: M[k].n }; })
    .sort(function (a, b) { return a.cod === "11" ? -1 : b.cod === "11" ? 1 : a.n.localeCompare(b.n, "es"); });
  var todos = [];
  var porCod = {};
  deps.forEach(function (d) {
    M[d.cod].m.forEach(function (m) {
      var x = { cod: m[0], nom: m[1], dep: d.n, dcod: d.cod, k: normal(m[1]) };
      todos.push(x); porCod[x.cod] = x;
    });
  });

  function tipo(cod) {
    var f = F[cod];
    if (!f) return "nada";
    if (f.modo === "linea") return "linea";
    if (f.modo === "correo") return "tramite";
    return "persona";
  }
  var COLOR = { linea: "c-linea", tramite: "c-tramite", persona: "c-persona", nada: "c-nada" };

  /* ---------- Selects ---------- */
  var selDep = $("dep"), selMun = $("mun");
  deps.forEach(function (d) {
    var o = document.createElement("option");
    o.value = d.cod; o.textContent = d.n;
    selDep.appendChild(o);
  });
  function llenarMunicipios(dcod, elegido) {
    selMun.innerHTML = "";
    if (!dcod) {
      selMun.disabled = true;
      selMun.appendChild(new Option("Primero el departamento", ""));
      return;
    }
    selMun.disabled = false;
    selMun.appendChild(new Option("Escoge…", ""));
    M[dcod].m.forEach(function (m) {
      var t = tipo(m[0]);
      var o = new Option(m[1] + (t === "linea" ? "  · en línea" : t === "tramite" ? "  · por correo" : ""), m[0]);
      selMun.appendChild(o);
    });
    if (elegido) selMun.value = elegido;
  }
  selDep.addEventListener("change", function () {
    llenarMunicipios(selDep.value);
    if (selDep.value === "11") { selMun.value = "11001"; mostrar("11001"); }
  });
  selMun.addEventListener("change", function () { if (selMun.value) mostrar(selMun.value); });

  /* ---------- Autocompletar ---------- */
  var q = $("q"), sug = $("sug"), activos = [], idx = -1;
  function buscar(texto) {
    var t = normal(texto);
    if (!t) return [];
    var empieza = [], contiene = [];
    todos.forEach(function (x) {
      if (x.k.indexOf(t) === 0) empieza.push(x);
      else if (x.k.indexOf(t) > -1 || normal(x.nom + " " + x.dep).indexOf(t) > -1) contiene.push(x);
    });
    function orden(a, b) {
      var ta = tipo(a.cod) === "nada" ? 1 : 0, tb = tipo(b.cod) === "nada" ? 1 : 0;
      return ta - tb || a.nom.localeCompare(b.nom, "es");
    }
    return empieza.sort(orden).concat(contiene.sort(orden)).slice(0, 8);
  }
  function pintarSug() {
    sug.innerHTML = "";
    activos.forEach(function (x, i) {
      var li = document.createElement("li");
      li.setAttribute("role", "option");
      li.id = "op-" + x.cod;
      li.setAttribute("aria-selected", i === idx ? "true" : "false");
      li.innerHTML = '<span><b>' + esc(x.nom) + '</b> <small>' + esc(x.dep) + '</small></span><span class="punto ' + COLOR[tipo(x.cod)] + '"></span>';
      li.addEventListener("mousedown", function (e) { e.preventDefault(); elegir(x); });
      sug.appendChild(li);
    });
    sug.hidden = !activos.length;
    q.setAttribute("aria-expanded", activos.length ? "true" : "false");
    if (idx > -1) q.setAttribute("aria-activedescendant", "op-" + activos[idx].cod); else q.removeAttribute("aria-activedescendant");
  }
  function elegir(x) {
    q.value = x.nom + ", " + x.dep;
    activos = []; idx = -1; pintarSug();
    mostrar(x.cod);
  }
  q.addEventListener("input", function () { activos = buscar(q.value); idx = activos.length ? 0 : -1; pintarSug(); });
  q.addEventListener("keydown", function (e) {
    if (!activos.length) return;
    if (e.key === "ArrowDown") { idx = (idx + 1) % activos.length; pintarSug(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { idx = (idx - 1 + activos.length) % activos.length; pintarSug(); e.preventDefault(); }
    else if (e.key === "Enter") { if (idx > -1) elegir(activos[idx]); e.preventDefault(); }
    else if (e.key === "Escape") { activos = []; idx = -1; pintarSug(); }
  });
  q.addEventListener("blur", function () { setTimeout(function () { activos = []; idx = -1; pintarSug(); }, 120); });

  /* ---------- Resultado ---------- */
  function boton(url, texto, clase) {
    return '<a class="' + (clase || "boton-a") + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(texto) + ' ↗</a>';
  }
  function fecha(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return "";
    var mes = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"][+p[1] - 1];
    return +p[2] + " de " + mes + " de " + p[0];
  }

  function mostrar(cod, sinScroll) {
    var x = porCod[cod];
    if (!x) return;
    var f = F[cod], t = tipo(cod), h = "";
    selDep.value = x.dcod; llenarMunicipios(x.dcod, cod);
    try { history.replaceState(null, "", "#" + cod); } catch (e) {}

    h += '<p class="donde">' + esc(x.dep) + '</p><h2>' + esc(x.nom) + '</h2>';

    if (f) {
      if (t === "linea") h += '<span class="etq linea">✔ Se pide en línea</span>';
      else if (t === "tramite") h += '<span class="etq tramite">✔ Se pide por correo</span>';
      else h += '<span class="etq persona">Toca ir en persona</span>';

      h += '<div class="opcion"><h3>Quién lo expide</h3><p><strong>' + esc(f.entidad || "Cuerpo de bomberos del municipio") + '</strong>' +
        (f.documento ? '<br>El documento se llama: ' + esc(f.documento) : "") + '</p></div>';

      var n = 1;
      if (f.linea && f.linea.url) {
        h += '<div class="opcion"><h3>' + (n++) + ' · Pídelo en línea</h3>' +
          '<p>' + esc(f.linea.nombre || "") + (f.linea.como ? '. ' + esc(f.linea.como) : "") + '</p>' +
          boton(f.linea.url, "Ir al trámite") +
          (f.video ? '<p style="margin:14px 0 6px"><strong>Mira cómo se hace:</strong></p><video src="' + esc(f.video) + '" controls playsinline muted preload="metadata" style="width:100%;border-radius:12px;background:#000"></video>' : "") +
          '</div>';
      }
      var pr = f.presencial;
      if (pr && (pr.direccion || pr.telefono || pr.correo || pr.oficina)) {
        var tit = t === "tramite" ? "Escríbeles" : t === "persona" ? "Ve a la oficina" : "Si prefieres ir o llamar";
        h += '<div class="opcion"><h3>' + (n++) + ' · ' + tit + '</h3><p>' +
          (pr.oficina ? '<strong>' + esc(pr.oficina) + '</strong>' : "") +
          (pr.direccion ? '<br>' + esc(pr.direccion) : "") +
          (pr.telefono ? '<br>Teléfono: ' + esc(pr.telefono) : "") +
          (pr.horario ? '<br>Horario: ' + esc(pr.horario) : "") +
          (pr.correo ? '<br>Correo: <a href="mailto:' + esc(pr.correo) + '">' + esc(pr.correo) + '</a>' : "") + '</p></div>';
      }
      var datos = [];
      if (f.costo) datos.push('<strong>Costo:</strong> ' + esc(f.costo));
      if (f.visita) datos.push('<strong>Visita:</strong> ' + esc(f.visita));
      if (f.vigencia) datos.push('<strong>Dura:</strong> ' + esc(f.vigencia));
      if (datos.length) h += '<div class="opcion"><h3>Lo que debes saber</h3><p>' + datos.join('<br>') + '</p>' + (f.costo ? '' : '<p>El costo no está publicado: pregúntalo antes de radicar.</p>') + '</div>';
      if (f.requisitos && f.requisitos.length) {
        h += '<div class="opcion"><h3>Qué llevar</h3><ul style="margin:0;padding-left:20px;color:var(--t2)">' +
          f.requisitos.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join("") + '</ul></div>';
      }
      if (f.notas) h += '<p class="nota">' + esc(f.notas) + '</p>';
      if (f.verificado) h += '<p class="verif">Datos revisados por Mónaco el ' + esc(fecha(f.verificado)) + '. Si algo cambió, avísale a tu asesor.</p>';
    } else {
      h += '<span class="etq persona">Pregunta en tu municipio</span>' +
        '<div class="opcion"><h3>Llama a los bomberos de ' + esc(x.nom) + '</h3>' +
        '<p>En ' + esc(x.nom) + ' todavía no tenemos el trámite revisado. El permiso lo da el <strong>cuerpo de bomberos del municipio</strong> (oficial o voluntario). Si el pueblo no tiene estación, pregunta en la <strong>alcaldía</strong> (Secretaría de Gobierno) qué cuerpo de bomberos atiende al municipio.</p>' +
        '<p>Pide el <strong>certificado o concepto de inspección de seguridad</strong> para un establecimiento de comercio. Pregunta cuánto cuesta, qué papeles piden y si te reciben la solicitud por correo.</p>' +
        boton("https://www.google.com/search?q=" + encodeURIComponent("bomberos " + x.nom + " " + x.dep + " inspección establecimiento comercio"), "Buscar los bomberos en Google", "boton-b") + '</div>' +
        '<p class="nota">Ojo: aunque tu municipio quede pegado a una ciudad grande, el permiso lo dan los bomberos del municipio donde está el local.</p>';
    }
    h += '<p class="compartir"><button type="button" id="copiar">Copiar enlace de este municipio</button></p>';

    var res = $("res");
    res.innerHTML = h;
    res.hidden = false;
    $("copiar").addEventListener("click", function (e) {
      var b = e.currentTarget, url = location.href;
      function listo() { b.textContent = "✔ Enlace copiado"; setTimeout(function () { b.textContent = "Copiar enlace de este municipio"; }, 2000); }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(listo, function () {});
    });
    if (!sinScroll) res.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ---------- Lista de ciudades revisadas ---------- */
  function pintarLista() {
    var grupos = {};
    Object.keys(F).forEach(function (cod) {
      var x = porCod[cod];
      if (!x) return;
      (grupos[x.dcod] = grupos[x.dcod] || []).push(x);
    });
    var cont = $("lista");
    deps.forEach(function (d) {
      var g = grupos[d.cod];
      if (!g) return;
      g.sort(function (a, b) { return a.nom.localeCompare(b.nom, "es"); });
      var div = document.createElement("div");
      div.className = "depto";
      div.innerHTML = "<h3>" + esc(d.n) + "</h3>";
      var chips = document.createElement("div");
      chips.className = "chips";
      g.forEach(function (x) {
        var b = document.createElement("button");
        b.type = "button";
        b.innerHTML = '<i class="' + COLOR[tipo(x.cod)] + '"></i>' + esc(x.nom);
        b.addEventListener("click", function () { q.value = x.nom + ", " + x.dep; mostrar(x.cod); });
        chips.appendChild(b);
      });
      div.appendChild(chips);
      cont.appendChild(div);
    });
  }

  pintarLista();
  var inicial = location.hash.replace("#", "");
  if (porCod[inicial]) { q.value = porCod[inicial].nom + ", " + porCod[inicial].dep; mostrar(inicial, true); }
})();
