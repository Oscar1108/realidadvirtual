// ======================================================
//   "BASE DE DATOS" EN LOCALSTORAGE
// ======================================================
function initDB() {
  // Nombre diferente al proyecto anterior
  if (!localStorage.getItem("opinionesVR")) {
    localStorage.setItem("opinionesVR", JSON.stringify([]));
  }
}

function obtenerComentarios() {
  return JSON.parse(localStorage.getItem("opinionesVR")) || [];
}

function guardarComentario(datos) {
  const comentarios = obtenerComentarios();

  const nuevoComentario = {
    id: Date.now(),
    nombre: datos.nombre,
    correo: datos.correo,
    grado: datos.grado,
    comentario: datos.comentario,
    fecha: new Date().toLocaleString("es-ES")
  };

  comentarios.push(nuevoComentario);
  localStorage.setItem("opinionesVR", JSON.stringify(comentarios));

  return nuevoComentario;
}

function eliminarComentario(id) {
  let comentarios = obtenerComentarios();
  comentarios = comentarios.filter(c => c.id !== id);
  localStorage.setItem("opinionesVR", JSON.stringify(comentarios));
  mostrarComentarios();
}

function mostrarComentarios() {
  const comentarios = obtenerComentarios();
  const tbody = document.getElementById("tablaComentarios");
  const contador = document.getElementById("totalComentarios");

  if (!tbody) return;

  tbody.innerHTML = "";

  if (contador) {
    contador.textContent = comentarios.length;
  }

  if (comentarios.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 2rem; color: #9ca3af;">
          Aún no se han registrado opiniones.
          <br><br>
          <a href="index.html#formulario" style="color: #22d3ee; text-decoration: underline;">
            Ir al formulario para agregar una
          </a>
        </td>
      </tr>
    `;
    return;
  }

  // Mostrar más recientes primero
  [...comentarios].reverse().forEach(c => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${c.nombre}</td>
      <td>${c.correo}</td>
      <td>${c.grado}</td>
      <td>${c.comentario}</td>
      <td>${c.fecha}</td>
      <td>
        <button onclick="eliminarComentario(${c.id})" class="btn-eliminar">
          🗑️ Eliminar
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function exportarJSON() {
  const comentarios = obtenerComentarios();
  
  if (comentarios.length === 0) {
    alert("No hay comentarios para exportar");
    return;
  }
  
  const dataStr = JSON.stringify(comentarios, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(dataBlob);
  link.download = `opiniones_vr_${Date.now()}.json`;
  link.click();
}

function limpiarDB() {
  if (confirm("¿Estás seguro de eliminar TODOS los comentarios?")) {
    localStorage.setItem("opinionesVR", JSON.stringify([]));
    mostrarComentarios();
    alert("Base de datos limpiada correctamente");
  }
}

// ======================================================
//   CONFIGURACIÓN GENERAL AL CARGAR LA PÁGINA
// ======================================================
window.addEventListener("DOMContentLoaded", function () {
  console.log("Página cargada - Aula Inmersiva 360");

  // Inicializar base de datos
  initDB();
  
  // Si estamos en la página de base de datos, mostrar comentarios
  if (document.getElementById("tablaComentarios")) {
    mostrarComentarios();
  }

  // Configurar formulario
  const form = document.getElementById("contactForm");
  const mensaje = document.getElementById("mensaje");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const datos = {
        nombre: document.getElementById("nombre").value.trim(),
        correo: document.getElementById("correo").value.trim(),
        grado: document.getElementById("grado").value.trim(),
        comentario: document.getElementById("comentario").value.trim()
      };

      if (!datos.nombre || !datos.correo || !datos.grado || !datos.comentario) {
        mensaje.textContent = "⚠️ Por favor, completa todos los campos.";
        mensaje.style.color = "#f97316";
        return;
      }

      guardarComentario(datos);

      mensaje.textContent = "✅ ¡Tu opinión se ha guardado correctamente!";
      mensaje.style.color = "#22c55e";

      form.reset();

      setTimeout(() => {
        mensaje.textContent = "";
      }, 3000);
    });
  }

  // Navegación suave
  document.querySelectorAll(".navbar a[href^='#']").forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const href = this.getAttribute("href");
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});

console.log("Script de Aula Virtual cargado correctamente");
