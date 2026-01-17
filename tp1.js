// Timeline for smooth sequencing
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

// First letter zoom animation
tl.fromTo(".first",
    { scale: 1, opacity: 1 },
    { scale: 3.0, duration: 0.6 }
)
.to(".first",
    { scale: 1, duration: 0.4 }
);

// Rotate remaining letters
tl.fromTo(".logo span:not(.first)",
    {
        rotationX: 90,
        opacity: 0
    },
    {
        rotationX: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.15
    },
    "-=0.2"
);

// Glow pulse (premium effect)
tl.to(".logo span",
    {
        textShadow: "0 0 20px rgba(0,255,255,0.8)",
        duration: 0.4,
        yoyo: true,
        repeat: 1
    }
);
