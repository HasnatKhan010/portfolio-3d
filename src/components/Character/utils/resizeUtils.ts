import * as THREE from "three";

const measured = new THREE.Vector2();

export function resizeStage(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  canvasDiv: React.RefObject<HTMLDivElement>
) {
  if (!canvasDiv.current) return false;
  const canvas3d = canvasDiv.current.getBoundingClientRect();
  const width = canvas3d.width;
  const height = canvas3d.height;

  if (width < 1 || height < 1) return false;

  renderer.getSize(measured);
  if (Math.abs(measured.x - width) < 0.5 && Math.abs(measured.y - height) < 0.5) {
    return false;
  }

  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  return true;
}
