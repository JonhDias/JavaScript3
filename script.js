document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const minInput = document.getElementById("min");
  const maxInput = document.getElementById("max");
  const resultadoEl = document.getElementById("resultado");

  const canvas = document.getElementById("fogos");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  function sortear(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function fogos() {
    const particles = [];
    const colors = ["#ec0b0bff", "#922525ff", "#ffffff"];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        radius: Math.random() * 3 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        life: 100
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life--;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.life <= 0) particles.splice(i, 1);
      });

      if (particles.length > 0) requestAnimationFrame(animate);
    }

    animate();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const min = Number(minInput.value);
    const max = Number(maxInput.value);

    if (isNaN(min) || isNaN(max) || min >= max) {
      alert("Informe valores válidos para o sorteio.");
      return;
    }

    const numeroSorteado = sortear(min, max);

    resultadoEl.textContent = numeroSorteado;

    fogos();
  });
});
