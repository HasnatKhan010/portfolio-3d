import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { MeshSurfaceSampler } from "three/addons/math/MeshSurfaceSampler.js";
import { FiRotateCcw, FiRotateCw } from "react-icons/fi";
import { prefersReducedMotion } from "../utils/reducedMotion";

// A small procedural camera for the portfolio. Sample its actual surfaces so
// the solid and point views share the same geometry and orientation.
function cameraModel() {
  const model = new THREE.Group();
  const body = new THREE.Group();
  const paint = (color: number, metalness = .28) =>
    new THREE.MeshStandardMaterial({ color, roughness: .42, metalness });
  const black = paint(0x202431);
  const graphite = paint(0x414754);
  const silver = paint(0xdeddd5, .38);
  const brass = paint(0xff995e);
  const glass = paint(0x113552);
  const part = (shape: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(shape, material);
    mesh.position.set(x, y, z);
    body.add(mesh);
    return mesh;
  };
  const box = (w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number) =>
    part(new RoundedBoxGeometry(w, h, d, 2, Math.min(.095, h / 3)), material, x, y, z);
  const barrel = (radius: number, depth: number, material: THREE.Material, z: number) => {
    const ring = part(new THREE.CylinderGeometry(radius, radius, depth, 80), material, .12, -.09, z);
    ring.rotation.x = Math.PI / 2;
  };

  box(3.5, 1.86, .94, black, 0, -.1, -.43);
  box(3.52, .39, .98, silver, 0, .84, -.43);
  box(3.5, .16, .96, silver, 0, -1.01, -.43);
  box(.63, 1.54, .38, graphite, -1.41, -.12, .08);
  box(.53, .265, .08, black, 1.32, .83, .08);
  box(.31, .185, .08, glass, 1.33, .84, .1);
  box(.24, .12, .06, brass, -1.4, .83, .08);
  box(.75, .15, .6, graphite, 0, 1.07, -.45);
  box(2.42, 1.42, .1, graphite, -.36, -.11, -.93);
  box(2.25, 1.24, .06, glass, -.36, -.11, -1);
  for (const x of [-1.27, -.7, 1.22]) {
    const r = x === -.7 ? .17 : .3;
    part(new THREE.CylinderGeometry(r, r, .18, 40), graphite, x, 1.12, -.39);
    part(new THREE.CylinderGeometry(r, r, .03, 40), silver, x, 1.22, -.39);
  }
  for (const y of [.36, -.06, -.5]) {
    part(new THREE.CylinderGeometry(.105, .105, .09, 32), silver, 1.27, y, -.94).rotation.x = Math.PI / 2;
  }
  barrel(.94, .2, silver, .12);
  barrel(.9, .22, graphite, .27);
  barrel(.84, .94, black, .77);
  barrel(.86, .075, brass, .44);
  for (let i = 0; i < 9; i++) barrel(.856, .024, graphite, .57 + i * .06);
  barrel(.855, .115, silver, 1.14);
  barrel(.79, .08, black, 1.24);
  barrel(.63, .04, graphite, 1.29);
  barrel(.59, .025, brass, 1.317);
  barrel(.56, .03, black, 1.336);
  barrel(.46, .02, glass, 1.36);
  barrel(.34, .02, black, 1.38);
  const reflection = part(new THREE.SphereGeometry(.124, 24, 18), paint(0x96bddd), -.025, .10, 1.398);
  reflection.scale.set(1.35, .62, .09);
  reflection.rotation.z = .62;
  model.add(body);
  body.updateMatrixWorld();

  const positions: number[] = [], colors: number[] = [];
  const sample = new THREE.Vector3();
  body.children.forEach(child => {
    const mesh = child as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
    const sampler = new MeshSurfaceSampler(mesh).build();
    mesh.geometry.computeBoundingSphere();
    const count = Math.ceil(750 * mesh.geometry.boundingSphere!.radius);
    const shade = mesh.material === brass ? [1, .36, .16] :
      mesh.material === silver ? [.95, .86, .62] : [.15, .55, .9];
    for (let i = 0; i < count; i++) {
      sampler.sample(sample);
      sample.applyMatrix4(mesh.matrixWorld);
      positions.push(sample.x, sample.y, sample.z);
      colors.push(...shade);
    }
  });
  const cloud = new THREE.BufferGeometry();
  cloud.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  cloud.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  const points = new THREE.Points(cloud, new THREE.PointsMaterial({
    size: .031, vertexColors: true, transparent: true, opacity: .82,
  }));
  model.add(points);
  return { model, body, points };
}

export default function CameraStudy() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [cloud, setCloud] = useState(false);
  const [failed, setFailed] = useState(false);
  const controls = useRef<{ turn: (angle: number) => void; mode: (dots: boolean) => void }>();

  useEffect(() => {
    const surface = canvas.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: surface, alpha: true, antialias: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    const scene = new THREE.Scene();
    const { model, body, points } = cameraModel();
    const camera = new THREE.PerspectiveCamera(32, 1, .1, 30);
    scene.add(model, new THREE.HemisphereLight(0xf4f9ff, 0xa8b9de, 1.5));
    const key = new THREE.DirectionalLight(0xffefcd, 2.6);
    key.position.set(-3, 6, 4);
    const rim = new THREE.DirectionalLight(0xffa365, 4);
    rim.position.set(2, 1, -3);
    scene.add(key, rim);
    let yaw = -.56;
    let frame = 0;
    let start = 0;
    let dragging = false;
    const reduced = prefersReducedMotion();
    model.rotation.set(.25, reduced ? yaw : -1.25, -.07, "YXZ");
    points.visible = false;

    // Render only while settling or responding to input.
    const draw = () => {
      frame = 0;
      const delta = yaw - model.rotation.y;
      model.rotation.y += reduced || Math.abs(delta) < .001 ? delta : delta * .18;
      renderer.render(scene, camera);
      if (Math.abs(yaw - model.rotation.y) > .0001) frame = requestAnimationFrame(draw);
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = surface;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = Math.max(6.5, 8.4 / camera.aspect);
      camera.updateProjectionMatrix();
      update();
    });
    resize.observe(surface);
    controls.current = {
      turn: angle => { yaw += angle; update(); },
      mode: dots => { points.visible = dots; body.visible = !dots; update(); },
    };
    surface.onpointerdown = e => {
      start = e.clientX;
      dragging = true;
      surface.setPointerCapture(e.pointerId);
    };
    surface.onpointermove = e => {
      if (!dragging) return;
      yaw += (e.clientX - start) * .014;
      start = e.clientX;
      update();
    };
    surface.onlostpointercapture = () => { dragging = false; };

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      surface.onpointerdown = surface.onpointermove = surface.onlostpointercapture = null;
      controls.current = undefined;
      model.traverse(object => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, []);

  if (failed) return (
    <div className="camera-study">
      <img src="/images/work/veriview.webp" alt="VeriView3D studio" className="product-image" />
      <small>3D rotation requires WebGL.</small>
    </div>
  );
  return (
    <div className="camera-study">
      <canvas ref={canvas} aria-label="Sample 3D camera. Drag horizontally to rotate or use the rotate buttons." />
      <div className="camera-controls">
        <button className="action round" aria-label="Rotate left" onClick={() => controls.current?.turn(-.55)}><FiRotateCcw /></button>
        <div className="lab-options">
          {["Solid", "Point cloud"].map((name, i) => (
            <button key={name} aria-pressed={cloud === !!i} onClick={() => {
              setCloud(!!i);
              controls.current?.mode(!!i);
            }}>{name}</button>
          ))}
        </div>
        <button className="action round" aria-label="Rotate right" onClick={() => controls.current?.turn(.55)}><FiRotateCw /></button>
      </div>
      <small>Sample geometry · Drag to rotate</small>
    </div>
  );
}
