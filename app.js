// ── DATOS ──
var habilidades = [
  { nombre: "Carlos M.",  ofrece: "Python / Data Science",  quiere: "Ingles",           categoria: "tech",    modalidad: "Online",     creditos: 3, desc: "Enseno Python desde cero, pandas y visualizacion." },
  { nombre: "Sofia R.",   ofrece: "Ingles C1",              quiere: "Programacion web",  categoria: "idiomas", modalidad: "Online",     creditos: 2, desc: "Enfocada en conversacion y negocio en ingles." },
  { nombre: "Diego L.",   ofrece: "Diseno UI/UX (Figma)",   quiere: "Gym",               categoria: "arte",    modalidad: "Presencial", creditos: 2, desc: "Disenador con 3 anos de experiencia." },
  { nombre: "Valeria T.", ofrece: "Crossfit y Nutricion",   quiere: "Diseno o musica",   categoria: "salud",   modalidad: "Presencial", creditos: 3, desc: "Entrenadora certificada, planes personalizados." },
  { nombre: "Andres P.",  ofrece: "Guitarra electrica",     quiere: "Frances o ingles",  categoria: "arte",    modalidad: "Presencial", creditos: 2, desc: "Toco desde los 15 anos, de cero a intermedio." },
  { nombre: "Mariana V.", ofrece: "JavaScript / React",     quiere: "Estadistica",       categoria: "tech",    modalidad: "Online",     creditos: 4, desc: "Frontend dev especializada en React y Next.js." },
  { nombre: "Luis H.",    ofrece: "Frances nativo",         quiere: "Programacion",      categoria: "idiomas", modalidad: "Online",     creditos: 2, desc: "Gramatica, pronunciacion y cultura francesa." },
  { nombre: "Camila O.",  ofrece: "Yoga y Meditacion",      quiere: "Ingles",            categoria: "salud",   modalidad: "Presencial", creditos: 2, desc: "Instructora certificada, sesiones de 1 hora." },
  { nombre: "Tomas G.",   ofrece: "Edicion de video",       quiere: "Marketing digital", categoria: "arte",    modalidad: "Chat",       creditos: 3, desc: "Premiere Pro y After Effects desde basico." }
];

var categoriaActual = "todos";

// ── RENDERIZAR TARJETAS ──
function renderizar(lista) {
  var grid = document.getElementById("grid");

  if (lista.length === 0) {
    grid.innerHTML = "<p class='empty'>No se encontraron habilidades.</p>";
    return;
  }

  var html = "";
  for (var i = 0; i < lista.length; i++) {
    var c = lista[i];
    html += '<div class="card">' +
      '<div class="card-top">' +
        '<div class="card-name">' + c.nombre + '</div>' +
        '<div class="credits">' + c.creditos + ' creditos</div>' +
      '</div>' +
      '<h3>' + c.ofrece + '</h3>' +
      '<div class="card-meta">' + c.modalidad + '</div>' +
      '<div class="tags">' +
        '<span class="tag tag-offer">Ofrece: ' + c.ofrece + '</span>' +
        '<span class="tag tag-want">Quiere: ' + c.quiere + '</span>' +
      '</div>' +
      '<p class="card-desc">' + c.desc + '</p>' +
      '<div class="card-footer">' +
        '<span>' + c.categoria + '</span>' +
        '<button class="btn-contact" onclick="contactar(\'' + c.nombre + '\')">Contactar</button>' +
      '</div>' +
    '</div>';
  }

  grid.innerHTML = html;
}

// ── FILTRAR ──
function filtrar() {
  var texto = document.getElementById("busqueda").value.toLowerCase();
  var resultado = [];

  for (var i = 0; i < habilidades.length; i++) {
    var c = habilidades[i];
    var coincideCategoria = (categoriaActual === "todos" || c.categoria === categoriaActual);
    var coincideTexto = !texto ||
      c.ofrece.toLowerCase().indexOf(texto) !== -1 ||
      c.quiere.toLowerCase().indexOf(texto) !== -1 ||
      c.nombre.toLowerCase().indexOf(texto) !== -1;

    if (coincideCategoria && coincideTexto) {
      resultado.push(c);
    }
  }

  renderizar(resultado);
}

function setCategoria(btn, cat) {
  var botones = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < botones.length; i++) {
    botones[i].classList.remove("active");
  }
  btn.classList.add("active");
  categoriaActual = cat;
  filtrar();
}

// ── MODAL ──
function abrirModal() {
  document.getElementById("overlay").classList.add("open");
}

function cerrarModal() {
  document.getElementById("overlay").classList.remove("open");
}

function cerrarSiAfuera(e) {
  if (e.target === document.getElementById("overlay")) {
    cerrarModal();
  }
}

function publicar() {
  var nombre    = document.getElementById("f-nombre").value.trim();
  var ofrece    = document.getElementById("f-ofrece").value.trim();
  var quiere    = document.getElementById("f-quiere").value.trim();
  var categoria = document.getElementById("f-categoria").value;
  var modalidad = document.getElementById("f-modalidad").value;
  var desc      = document.getElementById("f-desc").value.trim();

  if (!nombre || !ofrece || !quiere) {
    alert("Por favor completa: nombre, que ensenyas y que quieres aprender.");
    return;
  }

  if (!desc) {
    desc = "Sin descripcion.";
  }

  var nueva = {
    nombre:    nombre,
    ofrece:    ofrece,
    quiere:    quiere,
    categoria: categoria,
    modalidad: modalidad,
    desc:      desc,
    creditos:  Math.floor(Math.random() * 3) + 1
  };

  habilidades.unshift(nueva);
  cerrarModal();

  document.getElementById("f-nombre").value = "";
  document.getElementById("f-ofrece").value = "";
  document.getElementById("f-quiere").value = "";
  document.getElementById("f-desc").value   = "";

  filtrar();
  mostrarToast("Habilidad publicada con exito");
  document.getElementById("habilidades").scrollIntoView({ behavior: "smooth" });
}

// ── CONTACTAR ──
function contactar(nombre) {
  mostrarToast("Solicitud enviada a " + nombre);
}

// ── TOAST ──
function mostrarToast(msg) {
  var t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(function() {
    t.classList.remove("show");
  }, 3000);
}

// ── INICIO ──
renderizar(habilidades);
