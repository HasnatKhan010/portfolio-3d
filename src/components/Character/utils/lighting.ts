import * as THREE from "three";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";

export default function setLighting(scene: THREE.Scene, signal: AbortSignal) {
  const key = new THREE.DirectionalLight(0xffe2ca, 1.6);
  key.position.set(-3, 16, 5);
  key.target.position.set(0, 13, 0);
  const rim = new THREE.DirectionalLight(0xff975e, 3.2);
  rim.position.set(4, 1, -4);
  const point = new THREE.PointLight(0xc2d6ff, 0, 100, 3);
  point.position.set(3, 12, 4);
  scene.add(key, key.target, rim, point, new THREE.HemisphereLight(0xfff3ef, 0x827697, 0.55));

  new RGBELoader().load("/models/char_enviorment.hdr", (texture) => {
    if (signal.aborted) return texture.dispose();
    texture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = texture;
    scene.environmentIntensity = 0.65;
    scene.environmentRotation.set(5.76, 85.85, 1);
  });

  return point;
}
