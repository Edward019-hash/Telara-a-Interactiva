const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const controls = document.getElementById('controls');
const resetButton = document.getElementById('resetButton');

let particles = [];
let maxParticles = 100;
let connectionDistance = 100;
let particleSize = 3;
let particleColor = '#FFFFFF';
let lineColor = '#FFFFFF';
let bgColor = '#000000';

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function Particle(x, y) {
  this.x = x;
  this.y = y;
  this.size = particleSize;
  this.speedX = Math.random() * 0.5 - 0.25;
  this.speedY = Math.random() * 0.5 - 0.25;
}

Particle.prototype.update = function() {
  this.x += this.speedX;
  this.y += this.speedY;

  if (this.size > 0.2) this.size -= 0.1;
};

Particle.prototype.draw = function() {
  ctx.fillStyle = particleColor;
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
};

function connectParticles(p1, p2) {
  const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
  if (dist < connectionDistance) {
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 0.5;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.closePath();
    ctx.stroke();
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((particle, index) => {
    particle.update();
    particle.draw();
    particles.forEach((otherParticle, otherIndex) => {
      if (index !== otherIndex) {
        connectParticles(particle, otherParticle);
      }
    });
  });
  requestAnimationFrame(animateParticles);
}

function createParticles(e) {
  const xPos = e.x;
  const yPos = e.y;
  if (particles.length < maxParticles) {
    particles.push(new Particle(xPos, yPos));
  }
}

function resetParticles() {
  particles = [];
}

function updateSettings() {
  maxParticles = parseInt(document.getElementById('maxParticles').value);
  connectionDistance = parseInt(document.getElementById('connectionDistance').value);
  particleSize = parseInt(document.getElementById('particleSize').value);
  particleColor = document.getElementById('particleColor').value;
  lineColor = document.getElementById('lineColor').value;
  bgColor = document.getElementById('bgColor').value;
  canvas.style.backgroundColor = bgColor;
}

resetButton.addEventListener('click', resetParticles);
document.getElementById('controls').addEventListener('input', updateSettings);
canvas.addEventListener('mousemove', createParticles);

animateParticles();
