import { useEffect, useRef } from "react";
import * as THREE from "three";
import NET from "vanta/dist/vanta.net.min";

const VantaNetBG = () => {
    const vantaRef = useRef(null);
    const vantaEffect = useRef(null);

    useEffect(() => {
        if (!vantaEffect.current && vantaRef.current) {
            vantaEffect.current = NET({
                el: vantaRef.current,
                THREE,
                mouseControls: true,
                touchControls: true,
                minHeight: 200.00,
                minWidth: 200.00,
                scale: 1.0,
                scaleMobile: 1.0,
                color: 0x4f8cff,
                backgroundColor: 0x0a1026,
                points: 14.0,
                maxDistance: 22.0,
                spacing: 18.0,
                showDots: true,
                showLines: true,
                // Você pode ajustar os parâmetros acima para mais/menos pontos e linhas
            });
        }
        return () => {
            if (vantaEffect.current) {
                vantaEffect.current.destroy();
                vantaEffect.current = null;
            }
        };
    }, []);

    return (
        <div
            ref={vantaRef}
            style={{ position: "absolute", inset: 0, zIndex: 0 }}
        />
    );
};

export default VantaNetBG;
