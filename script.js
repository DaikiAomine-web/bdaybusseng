
const envelope = document.getElementById("envelope");
const letterSection = document.getElementById("letterSection");
const closeLetter = document.getElementById("closeLetter");
const welcome = document.querySelector(".welcome");

envelope.addEventListener("click", () => {
    envelope.querySelector(".envelope-flap").style.transform =
        "rotateX(180deg)";

    setTimeout(() => {
        welcome.style.opacity = "0";
        welcome.style.transform = "scale(0.9)";

        setTimeout(() => {
            letterSection.style.display = "flex";

            requestAnimationFrame(() => {
                letterSection.classList.add("show");
            });
        }, 500);
    }, 500);
});

closeLetter.addEventListener("click", () => {
    letterSection.classList.remove("show");

    setTimeout(() => {
        letterSection.style.display = "none";
        welcome.style.opacity = "1";
        welcome.style.transform = "scale(1)";
        envelope.querySelector(".envelope-flap").style.transform =
            "rotateX(0deg)";
    }, 600);
});

// =====================================
// MAGICAL BACKGROUND DECORATIONS
// =====================================

const background = document.querySelector(".background");

// Moon
const moon = document.createElement("div");
moon.className = "moon";
background.appendChild(moon);

// Floating blue petals - increased to 70
for (let i = 0; i < 70; i++) {
    const petal = document.createElement("div");
    petal.className = "floating-petal";

    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--duration", `${7 + Math.random() * 12}s`);
    petal.style.setProperty("--delay", `${Math.random() * -20}s`);
    petal.style.setProperty("--petal-width", `${7 + Math.random() * 10}px`);
    petal.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);

    background.appendChild(petal);
}

// Glowing fireflies
for (let i = 0; i < 35; i++) {
    const firefly = document.createElement("div");
    firefly.className = "firefly";

    firefly.style.left = `${Math.random() * 100}%`;
    firefly.style.top = `${Math.random() * 100}%`;
    firefly.style.setProperty("--duration", `${3 + Math.random() * 5}s`);
    firefly.style.setProperty("--delay", `${Math.random() * -8}s`);

    background.appendChild(firefly);
}
