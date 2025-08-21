import { Particle } from "./particle.js";
import Vector from "./vector.js";
import SliderController from "./sliderController.js";

window.onload = function () {
  const canvas = document.getElementById("myCanvas");
  const ctx = canvas.getContext("2d");

  // Setup sliders with SliderController
  const sliderConfig = [
    {
      sliderId: "gravitySlider",
      valueId: "gravityValue",
      parse: parseFloat,
      toFixed: 2,
    },
    {
      sliderId: "radiusSlider",
      valueId: "radiusValue",
      parse: parseFloat,
      toFixed: 0,
    },
    {
      sliderId: "velYSlider",
      valueId: "velYValue",
      parse: parseFloat,
      toFixed: 1,
    },
    {
      sliderId: "dampingSlider",
      valueId: "dampingValue",
      parse: parseFloat,
      toFixed: 2,
    },
    {
      sliderId: "boundaryWidthSlider",
      valueId: "boundaryWidthValue",
      parse: parseFloat,
      toFixed: 0,
    },
    {
      sliderId: "boundaryHeightSlider",
      valueId: "boundaryHeightValue",
      parse: parseFloat,
      toFixed: 0,
    },
  ];
  const sliders = new SliderController(sliderConfig);

  let particle;
  let targetPosition;

  function createParticle() {
    particle = new Particle(
      canvas.width / 2,
      canvas.height / 2,
      sliders.getValue("gravitySlider"),
      sliders.getValue("radiusSlider"),
      sliders.getValue("dampingSlider")
    );
    particle.velocity.y = sliders.getValue("velYSlider");
    targetPosition = particle.position.copy();
  }

  // Slider event listeners
  document.getElementById("gravitySlider").addEventListener("input", () => {
    particle.gravity = sliders.getValue("gravitySlider");
    sliders.updateDisplays();
  });
  document.getElementById("radiusSlider").addEventListener("input", () => {
    particle.radius = sliders.getValue("radiusSlider");
    sliders.updateDisplays();
  });
  document.getElementById("velYSlider").addEventListener("input", () => {
    particle.velocity.y = sliders.getValue("velYSlider");
    sliders.updateDisplays();
  });
  document.getElementById("dampingSlider").addEventListener("input", () => {
    particle.collisionDamping = sliders.getValue("dampingSlider");
    sliders.updateDisplays();
  });

  // Reset button
  document.getElementById("resetBtn").addEventListener("click", () => {
    particle.position.x = canvas.width / 2;
    particle.position.y = canvas.height / 2;
    particle.velocity.x = 0;
    particle.velocity.y = 0;
    targetPosition = particle.position.copy();
    particle.gravity = sliders.getValue("gravitySlider");
    particle.radius = sliders.getValue("radiusSlider");
    particle.collisionDamping = sliders.getValue("dampingSlider");
    particle.velocity.y = sliders.getValue("velYSlider");
    sliders.updateDisplays();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  function resizeCanvas() {
    // Set canvas size to its actual rendered size to avoid distortion
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    createParticle();
    sliders.updateDisplays();
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Get boundary width/height from sliders and center the box
    const boxWidth = sliders.getValue("boundaryWidthSlider");
    const boxHeight = sliders.getValue("boundaryHeightSlider");
    const left = (canvas.width - boxWidth) / 2;
    const right = left + boxWidth;
    const top = (canvas.height - boxHeight) / 2;
    const bottom = top + boxHeight;

    // Draw purple boundary box
    ctx.save();
    ctx.strokeStyle = "#ea51daff";
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(right, top);
    ctx.lineTo(right, bottom);
    ctx.lineTo(left, bottom);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Use Particle's boundary collision handler (pass boundaries)
    particle.handleBoundaryCollision(left, right, top, bottom, targetPosition);
    // Now apply gravity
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
