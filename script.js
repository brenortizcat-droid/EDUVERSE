function siguiente(id) {
  document.querySelectorAll('.pantalla').forEach(function(p) {
    p.classList.remove('activa');
  });

  document.getElementById(id).classList.add('activa');
  window.scrollTo(0, 0);
}

let estrellas = 0;

function capturarEstrella(el) {
  estrellas++;

  document.getElementById('contador-estrellas').innerText =
    '⭐ ' + estrellas + ' / 5';

  document.getElementById('progreso-spidey').style.width =
    (estrellas * 20) + '%';

  el.style.left = Math.random() * 80 + '%';
  el.style.top = Math.random() * 60 + '%';

  if (estrellas >= 5) {
    document.getElementById('recompensa1').classList.remove('oculto');
  }
}

function meterGol() {
  var balon = document.getElementById('balon');

  balon.style.transform = 'translateY(-130px) scale(1.2)';

  setTimeout(function() {
    document.getElementById('gol').classList.remove('oculto');
  }, 800);
}

let tiempo = 0;

function iniciarEscape() {
  tiempo = 0;

  var contador = document.getElementById('contador-zombie');

  var intervalo = setInterval(function() {
    tiempo++;

    contador.innerText = '🏃 ' + tiempo + ' / 10 segundos';

    if (tiempo >= 10) {
      clearInterval(intervalo);
      document.getElementById('superviviente').classList.remove('oculto');
    }
  }, 1000);
}