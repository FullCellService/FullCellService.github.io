document.addEventListener("DOMContentLoaded", function() {

  emailjs.init("E7RCCGBrNFZqvpKRG");

  const form = document.getElementById("formulario");
  const estado = document.getElementById("estado");
  const btnWsp = document.getElementById("btn-wsp");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = form.nombre.value;
    const correo = form.correo.value;
    const mensaje = form.mensaje.value;

    estado.innerText = "Enviando...";

    emailjs.send("service_z8iugsn", "template_a4z3rxp", {
      nombre,
      correo,
      mensaje
    })
    .then(() => {
      estado.innerText = "✅ Correo enviado";
      form.reset();
    })
    .catch(() => {
      estado.innerText = "❌ Error";
    });
  });

  btnWsp.addEventListener("click", function(e) {
    e.preventDefault();
    window.open("https://wa.me/50663214629?text=Hola, quiero información 📱");
  });

});

// MODAL
function abrirModal(tipo) {
  const modal = document.getElementById("modal");
  const contenido = document.getElementById("contenido-modal");

  if (tipo === "reparaciones") {
    contenido.innerHTML = `
      <h2>🔧 Reparaciones</h2>
      <div class="modal-grid">
        <div onclick="cotizar('Pantalla')"><img src="https://http2.mlstatic.com/D_NQ_NP_837696-CBT51465054580_092022-O.webp"><p>Pantallas</p></div>
        <div onclick="cotizar('Batería')"><img src="https://www.celuinfo.com/img/cms/bateria-de-3349mah-para-iphone-15-con-chip-original-reparacion-repuestos-moviles.webp"><p>Baterías</p></div>
        <div onclick="cotizar('Puerto de carga')"><img src="https://http2.mlstatic.com/D_NQ_NP_747005-MLM83470144836_042025-O-repuesto-tarjeta-centro-de-carga-para-galaxy-a54-a546e.webp"><p>Carga</p></div>
        <div onclick="cotizar('Parlante')"><img src="https://www.evophone.com.ar/wp-content/uploads/2016/08/1672675482e1067c3bc0912ab1507e498ba1e6a153.jpg"><p>Parlante</p></div>
        <div onclick="cotizar('Camara')"><img src="https://th.bing.com/th/id/R.a403b6d13b8d430994ecbba182cb050a?rik=A1vCGYLt3Hxm8g&pid=ImgRaw&r=0"><p>Camara</p></div>
        <div onclick="cotizar('Flexs')"><img src="https://http2.mlstatic.com/D_NQ_NP_673540-MLA97254716241_112025-O.webp"><p>Flexs</p></div>
        <div onclick="cotizar('Tapas traseras')"><img src="https://www.evophone.com.ar/wp-content/uploads/2016/08/1695075718e34ab1d39454587b025a599d29d1d76b.jpg"><p>Tapas traseras</p></div>
        <div onclick="cotizar('Flexs de Botones')"><img src="https://tse1.mm.bing.net/th/id/OIP.P9kBnyJKIknzWf4Ik-a-aAHaEH?rs=1&pid=ImgDetMain&o=7&rm=3"><p>Flexs de Botones</p></div>
      </div>
    `;
  }

  if (tipo === "accesorios") {
    contenido.innerHTML = `
      <h2>📦 Accesorios</h2>
      <div class="modal-grid">
        <div onclick="cotizar('Funda')"><img src="https://tse3.mm.bing.net/th/id/OIP.sKiM8HHpwWHeioI_VX4ISwHaHa?w=800&h=800&rs=1&pid=ImgDetMain&o=7&rm=3"><p>Fundas</p></div>
        <div onclick="cotizar('Temperado')"><img src="https://http2.mlstatic.com/D_NQ_NP_930714-MLM80279325682_112024-O.webp"><p>Temperados</p></div>
        <div onclick="cotizar('Cargador')"><img src="https://tse2.mm.bing.net/th/id/OIP.x-dMweUAWb6xCG7tsgba1gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"><p>Cargadores</p></div>
        <div onclick="cotizar('Audifonos')"><img src="https://tse1.mm.bing.net/th/id/OIP.9-0J6y8BJiAlJ23uByM0BwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"><p>Audifonos</p></div>
        <div onclick="cotizar('Powerbanks')"><img src="https://tse3.mm.bing.net/th/id/OIP.sZwQ4LZ4fqGAc03LDIBOKwHaIX?rs=1&pid=ImgDetMain&o=7&rm=3"><p>Powerbanks</p></div>
        <div onclick="cotizar('Controles PS4/PS5')"><img src="https://tse1.mm.bing.net/th/id/OIP.eIpdtzD9tO5ew_INBgs_PQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3"><p>Controles PS4/PS5</p></div>
      </div>
    `;
  }

  if (tipo === "sobre") {
    contenido.innerHTML = `
      <h2>👨‍🔧 Sobre mí</h2>
      <p>Soy un técnico con experiencia que ofrece servicio profesional y garantizado.</p>
    `;
  }

  modal.style.display = "block";
}

function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

function cotizar(producto) {
  const mensaje = `Hola, quiero cotizar: ${producto}`;
  window.open(`https://wa.me/50663214629?text=${encodeURIComponent(mensaje)}`);
}

// cerrar afuera
window.onclick = function(e) {
  const modal = document.getElementById("modal");
  if (e.target === modal) {
    modal.style.display = "none";
  }
};