document.addEventListener("DOMContentLoaded", () => {
    
    
    const canvas = document.getElementById("snow-canvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener("resize", () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const snowflakes = Array.from({ length: 75 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 3 + 1,
            speed: Math.random() * 1 + 0.4,
            wind: Math.random() * 0.5 - 0.25,
            opacity: Math.random() * 0.6 + 0.2
        }));

        function drawSnow() {
            ctx.clearRect(0, 0, width, height);
            snowflakes.forEach(flake => {
                ctx.beginPath();
                ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
                ctx.fill();

                flake.y += flake.speed;
                flake.x += flake.wind;

                if (flake.y > height) { flake.y = -5; flake.x = Math.random() * width; }
                if (flake.x > width) flake.x = 0;
                if (flake.x < 0) flake.x = width;
            });
            requestAnimationFrame(drawSnow);
        }
        drawSnow();
    }

    
    const runawayBtn = document.getElementById("runaway-btn");
    if (runawayBtn) {
        const frases = [
            "¡Nop, intenta otra vez! 😜",
            "¡Error 404: Opción no válida! 😂",
            "¡Tienes que aceptar! ✨",
            "¡Muy lenta! 🏃‍♀️💨"
        ];
        let count = 0;

        const moverBoton = () => {
            const x = Math.random() * 160 - 80;
            const y = Math.random() * 120 - 60;
            runawayBtn.style.transform = `translate(${x}px, ${y}px)`;
            runawayBtn.textContent = frases[count % frases.length];
            count++;
        };

        runawayBtn.addEventListener("mouseover", moverBoton);
        runawayBtn.addEventListener("click", moverBoton);
    }

    
    const giftBox = document.getElementById("gift-box");
    const giftReveal = document.getElementById("gift-reveal");
    const giftInstruction = document.querySelector(".gift-instruction");

    if (giftBox) {
        giftBox.addEventListener("click", () => {
            if (!giftBox.classList.contains("opened")) {
                giftBox.classList.add("opened");
                giftInstruction.textContent = "¡Sabía que te iba a gustar! 🎄✨";
                
                setTimeout(() => {
                    giftReveal.classList.remove("hidden");
                }, 300);
            }
        });
    }
});