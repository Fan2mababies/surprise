const canvas = document.getElementById('heartCanvas');
const context = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const particleCount = 700;
const colors = ['#00d2ff', '#3a7bd5', '#00e5ff'];

function getHeartPoint(t, scale) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return { x: x * scale, y: y * scale };
}

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        const t = Math.random() * Math.PI * 2;
        const target = getHeartPoint(t, canvas.width / 80);
        this.targetX = canvas.width / 2 + target.x;
        this.targetY = canvas.height / 2 + target.y - 50;
        this.speed = Math.random() * 0.05 + 0.02;
        this.size = Math.random() * 2 + 1;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.angle = Math.random() * Math.PI * 2;
        this.oscillationSpeed = Math.random() * 0.1 + 0.05;
        this.oscillationRadius = Math.random() * 5 + 2;
    }
    update() {
        this.x += (this.targetX - this.x) * this.speed;
        this.y += (this.targetY - this.y) * this.speed;
        this.angle += this.oscillationSpeed;
        const offsetX = Math.cos(this.angle) * this.oscillationRadius;
        const offsetY = Math.sin(this.angle) * this.oscillationRadius;
        
        context.beginPath();
        context.arc(this.x + offsetX, this.y + offsetY, this.size, 0, Math.PI * 2);
        context.fillStyle = this.color;
        context.shadowBlur = 15;
        context.shadowColor = this.color;
        context.fill();
    }
}

for (let i = 0; i < particleCount; i++) particles.push(new Particle());

let tempsEcoule = 0;
function animate() {
    context.fillStyle = 'rgba(0, 0, 0, 0.2)';
    context.fillRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => particle.update());

    tempsEcoule++;
    if (tempsEcoule === 360) {
        window.location.href = 'fin.html';
        return;
    }
    requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});