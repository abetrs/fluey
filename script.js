import { Particle } from "./particle.js";
import Vector from "./vector.js";

window.onload = function () {
  const canvas = document.getElementById("myCanvas");
  const ctx = canvas.getContext("2d");

  let particle;
  let targetPosition;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Place particle in center on resize
    particle = new Particle(canvas.width / 2, canvas.height / 2);
    targetPosition = particle.position.copy();
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Physics: gravity and velocity
    particle.velocity.y += particle.gravity;
    targetPosition.add(particle.velocity);
    // Smooth movement
    particle.position.lerpTo(targetPosition, 0.2);

    // Draw the particle
    const circle = particle.getCircle();
    ctx.beginPath();
    ctx.arc(circle.x, circle.y, circle.radius, 0, 2 * Math.PI);
    ctx.fillStyle = circle.color;
    ctx.fill();

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  animate();
};
