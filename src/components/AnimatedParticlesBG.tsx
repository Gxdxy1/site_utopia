import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";

const particlesOptions = {
    background: {
        color: "transparent"
    },
    fpsLimit: 60,
    interactivity: {
        events: {
            onClick: { enable: false, mode: "push" },
            onHover: { enable: false, mode: "repulse" },
            resize: { enable: true }
        },
    },
    particles: {
        color: { value: "#4f8cff" },
        links: {
            color: "#4f8cff",
            distance: 120,
            enable: true,
            opacity: 0.45,
            width: 2.2,
            triangles: { enable: true, color: "#4f8cff", opacity: 0.12 },
        },
        collisions: { enable: false },
        move: {
            direction: "none",
            enable: true,
            outModes: { default: "bounce" },
            random: false,
            speed: 0.7,
            straight: false
        },
        number: { density: { enable: true, area: 800 }, value: 110 },
        opacity: { value: 0.7 },
        shape: { type: "circle" },
        size: { value: { min: 1.5, max: 3.5 } }
    },
    detectRetina: true
};

export default function AnimatedParticlesBG() {
    const particlesInit = useCallback(async (engine) => {
        await loadFull(engine);
    }, []);

    return (
        <Particles
            id="tsparticles"
            init={particlesInit}
            options={particlesOptions}
            style={{ position: "absolute", inset: 0, zIndex: 0 }}
        />
    );
}
