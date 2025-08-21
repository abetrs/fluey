import Vector from "./vector.js";

class Particle {
  constructor(x, y, gravity = 0.1, radius = 10, collisionDamping = 1) {
    this.position = new Vector(x, y);
    this.velocity = new Vector(0, 0);
    this.gravity = gravity;
    this.radius = radius;
    this.collisionDamping = collisionDamping;
  }

  // Handles boundary collision and updates targetPosition and velocity accordingly
  // Accepts left, right, top, bottom boundaries
  handleBoundaryCollision(left, right, top, bottom, targetPosition) {
    // Left
    if (targetPosition.x - this.radius < left) {
      targetPosition.x = left + this.radius;
      this.velocity.x *= -1 * this.collisionDamping;
    }
    // Right
    if (targetPosition.x + this.radius > right) {
      targetPosition.x = right - this.radius;
      this.velocity.x *= -1 * this.collisionDamping;
    }
    // Top
    if (targetPosition.y - this.radius < top) {
      targetPosition.y = top + this.radius;
      this.velocity.y *= -1 * this.collisionDamping;
    }
    // Bottom
    if (targetPosition.y + this.radius > bottom) {
      targetPosition.y = bottom - this.radius;
      this.velocity.y *= -1 * this.collisionDamping;
    }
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
