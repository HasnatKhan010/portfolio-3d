import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import loadCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { resizeStage } from "./utils/resizeUtils";
import { handleMouseMove, handleHeadRotation } from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setCharTimeline } from "../utils/GsapScroll";

export default function Scene({ onError }: { onError: () => void }) {
  const stage = useRef<HTMLDivElement>(null);
  const face = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = stage.current!;
    const controller = new AbortController();
    const { signal } = controller;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(14.5, 1, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: window.devicePixelRatio < 2,
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    host.appendChild(renderer.domElement);
    renderer.domElement.addEventListener("webglcontextlost", onError, { signal });
    const resize = () => resizeStage(renderer, camera, stage);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const light = setLighting(scene, signal);
    let animations: gsap.Context | undefined;
    let removeHover: (() => void) | undefined;
    let frame = 0;
    let visible = true;
    let draw: (() => void) | undefined;
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) draw?.();
    });
    visibility.observe(host);

    async function start() {
      const gltf = await loadCharacter(signal);
      if (signal.aborted) return;
      const model = gltf.scene;
      const clips = setAnimations(gltf);
      removeHover = clips.hover(gltf, face.current!);
      scene.add(model);
      await renderer.compileAsync(model, camera, scene);
      if (signal.aborted) return;

      const head = model.getObjectByName("spine006");
      const screen = model.getObjectByName("screenlight") as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
      animations = gsap.context(() => setCharTimeline(model, camera));
      let mouse = { x: 0, y: 0 };
      document.addEventListener("pointermove", (event) => {
        handleMouseMove(event, (x, y) => { mouse = { x, y }; });
      }, { signal });
      const clock = new THREE.Clock();
      draw = function renderFrame() {
        frame = 0;
        if (!visible || signal.aborted) return;
        clips.mixer.update(Math.min(clock.getDelta(), 0.05));
        if (head) handleHeadRotation(head, mouse.x, mouse.y, 0.1, 0.2, THREE.MathUtils.lerp);
        if (screen) light.intensity = screen.material.opacity > 0.9 ? screen.material.emissiveIntensity * 20 : 0;
        renderer.render(scene, camera);
        if (!host.classList.contains("is-ready")) host.classList.add("is-ready");
        frame = requestAnimationFrame(renderFrame);
      };
      draw();
    }

    start().catch(() => {
      if (!signal.aborted) onError();
    });
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      visibility.disconnect();
      observer.disconnect();
      removeHover?.();
      animations?.revert();
      scene.environment?.dispose();
      scene.traverse((part) => {
        if (part instanceof THREE.Mesh) {
          part.geometry.dispose();
          const materials = Array.isArray(part.material) ? part.material : [part.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onError]);

  return (
    <div className="character-model" ref={stage} aria-hidden="true">
      <div className="character-hover" ref={face} />
    </div>
  );
}
