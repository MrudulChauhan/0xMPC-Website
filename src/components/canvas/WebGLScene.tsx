"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function WebGLScene() {
    const mountRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef(0);
    const mouseRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // ─── Renderer ──────────────────────────────────────────────────────────────
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0, 6);

        // ─── Minimal Star Field (white only, circular) ──────────────────────────────
        const starCount = window.innerWidth < 768 ? 400 : 1200;
        const starPos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 14 + Math.random() * 6;
            starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            starPos[i * 3 + 2] = r * Math.cos(phi);
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
        const starMat = new THREE.ShaderMaterial({
            transparent: true,
            vertexShader: `void main() { gl_PointSize = mix(0.8, 1.8, step(0.96, fract(position.x * 17.3))); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
            fragmentShader: `void main() { vec2 c=gl_PointCoord-0.5; float d=length(c); if(d>0.5) discard; gl_FragColor=vec4(1.0,1.0,1.0,smoothstep(0.5,0.0,d)*0.45); }`,
        });
        scene.add(new THREE.Points(starGeo, starMat));

        // ─── Main Morphing Sphere — DeFi / Orange / Black style ──────────────────
        const sphereGeo = new THREE.SphereGeometry(1.5, 128, 128);

        const sphereMat = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uDistort: { value: 0.28 },
                uSpeed: { value: 0.35 },
                uOpacity: { value: 1.0 },
            },
            vertexShader: `
        uniform float uTime;
        uniform float uDistort;
        uniform float uSpeed;
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying float vDisp;

        float wave(vec3 p, float t) {
          float v = 0.0;
          float a = 0.5;
          for (int i = 0; i < 4; i++) {
            v += a * sin(p.x * (1.0 + float(i) * 0.5) + t * uSpeed) *
                     sin(p.y * (1.3 + float(i) * 0.4) + t * uSpeed * 0.7) *
                     sin(p.z * (1.1 + float(i) * 0.3) + t * uSpeed * 0.5);
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vNormal = normal;
          vPosition = position;
          float disp = wave(position * 0.7, uTime);
          vDisp = disp;
          vec3 newPos = position + normal * disp * uDistort;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
        }
      `,
            fragmentShader: `
        uniform float uTime;
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying float vDisp;

        void main() {
          // Fresnel — bright whitish rim
          vec3 viewDir = normalize(cameraPosition - vPosition);
          float fresnel = pow(1.0 - abs(dot(viewDir, normalize(vNormal))), 2.8);

          // DeFi orange core glow
          vec3 darkBase = vec3(0.03, 0.02, 0.01);   // near black
          vec3 orangeGlow = vec3(1.0, 0.42, 0.10);  // #FF6B1A
          vec3 whiteEdge = vec3(1.0, 0.95, 0.90);   // warm white

          // Blend based on fresnel + displacement
          float t = (vPosition.y + 1.5) / 3.0;
          vec3 col = mix(darkBase, orangeGlow * 0.5, t * 0.4);
          col = mix(col, orangeGlow, fresnel * 0.6);
          col = mix(col, whiteEdge, pow(fresnel, 1.5) * 0.45);

          // Displacement adds subtle orange highlight streaks
          col += orangeGlow * abs(vDisp) * 0.18;

          // Restrained alpha — sphere is dark/moody not bright
          float alpha = mix(0.0, 0.7, fresnel * fresnel) + abs(vDisp) * 0.06;
          alpha = clamp(alpha * uOpacity, 0.0, 0.75);

          gl_FragColor = vec4(col, alpha);
        }
      `,
            transparent: true,
            side: THREE.FrontSide,
            depthWrite: false,
            blending: THREE.NormalBlending,
        });

        const sphere = new THREE.Mesh(sphereGeo, sphereMat);
        sphere.position.set(1.8, 0, 0);
        scene.add(sphere);

        // ─── Outer wireframe shell (very faint, DeFi network feel) ────────────────
        const wireMat = new THREE.ShaderMaterial({
            uniforms: { uOpacity: { value: 1.0 } },
            vertexShader: `void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
            fragmentShader: `uniform float uOpacity; void main() { gl_FragColor = vec4(1.0, 0.42, 0.1, 0.06 * uOpacity); }`,
            transparent: true,
            wireframe: true,
        });
        const wireGeo = new THREE.IcosahedronGeometry(1.65, 3);
        const wireframe = new THREE.LineSegments(new THREE.WireframeGeometry(wireGeo), wireMat);
        wireframe.position.set(1.8, 0, 0);
        scene.add(wireframe);

        // ─── Event Listeners ───────────────────────────────────────────────────────
        const onMouse = (e: MouseEvent) => {
            mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
        };
        const onScroll = () => {
            scrollRef.current = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
        };
        const onResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener("mousemove", onMouse, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize);

        // ─── Animation ────────────────────────────────────────────────────────────
        // UX DESIGN PRINCIPLE: sphere lives in hero right-side ONLY.
        // When user scrolls away, it scales down to ~12% and drifts to top-right corner
        // so it NEVER obscures content on other sections.
        const HERO_X = 1.8, HERO_Y = 0.0;
        const CORNER_X = 3.2, CORNER_Y = 2.0;
        const HERO_SCALE = 1.0, CORNER_SCALE = 0.12;

        let cX = HERO_X, cY = HERO_Y, cScale = HERO_SCALE;
        let cOpacity = 1.0, cCamX = 0, cDistort = 0.28;
        const clock = new THREE.Clock();
        let animId: number;

        const animate = () => {
            animId = requestAnimationFrame(animate);
            const t = clock.getElapsedTime();
            const scroll = scrollRef.current;

            // Hero = scroll < 0.12, then fade to tiny corner element
            const inHero = scroll < 0.08;
            const fadeOut = Math.max(0, Math.min(1, (scroll - 0.08) / 0.06));

            const tX = inHero ? HERO_X : CORNER_X;
            const tY = inHero ? HERO_Y : CORNER_Y;
            const tScale = inHero ? HERO_SCALE : CORNER_SCALE;
            const tOpacity = 1 - fadeOut * 0.9; // stays at 10% opacity max when in corner
            const tDistort = inHero ? 0.28 : 0.15;

            const lf = 0.035;
            cX += (tX - cX) * lf;
            cY += (tY - cY) * lf;
            cScale += (tScale - cScale) * lf;
            cOpacity += (tOpacity - cOpacity) * lf;
            cDistort += (tDistort - cDistort) * (lf * 2);
            cCamX += (mouseRef.current.x * 0.12 - cCamX) * 0.03;

            sphere.position.x = cX;
            sphere.position.y = cY;
            sphere.scale.setScalar(cScale);
            wireframe.position.x = cX;
            wireframe.position.y = cY;
            wireframe.scale.setScalar(cScale * 1.04);
            sphereMat.uniforms.uTime.value = t;
            sphereMat.uniforms.uDistort.value = cDistort;
            sphereMat.uniforms.uOpacity.value = cOpacity;
            wireMat.uniforms.uOpacity.value = cOpacity;

            // Slow rotation
            sphere.rotation.y += 0.0018 + mouseRef.current.x * 0.004;
            sphere.rotation.x += 0.0010 + mouseRef.current.y * 0.002;
            wireframe.rotation.y = sphere.rotation.y * 0.7;
            wireframe.rotation.x = sphere.rotation.x * 0.7;

            // Camera mouse drift — ONLY in hero
            const camInfluence = inHero ? 1 : 0;
            camera.position.x += (cCamX * camInfluence - camera.position.x) * 0.02;
            camera.position.y += (mouseRef.current.y * 0.08 * camInfluence - camera.position.y) * 0.02;
            camera.lookAt(0, 0, 0);

            // Stars slow drift
            scene.children[0].rotation.y = t * 0.006;

            renderer.render(scene, camera);
        };

        animate();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("mousemove", onMouse);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onResize);
            renderer.dispose();
            if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 0 }}
        />
    );
}
