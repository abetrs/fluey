import Vector from "./vector.js";

class Particle {
  constructor(x, y, gravity = 0.1, radius = 10) {
    this.position = new Vector(x, y);
    this.velocity = new Vector(0, 0);
    this.gravity = gravity;
    this.radius = radius;
  }

  // Returns a circle object with current properties
  getCircle() {
    return {
      x: this.position.x,
      y: this.position.y,
      radius: this.radius,
      color: "rgb(30,200,180)",
    };
  }
}

export { Particle };
