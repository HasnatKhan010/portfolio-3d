import type * as THREE from "three";
import gsap from "gsap";
import { prefersReducedMotion } from "../../utils/reducedMotion";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function startTimeline() {
  const context = gsap.context(setAllTimeline);
  return () => context.revert();
}

export function setCharTimeline(
  character: THREE.Object3D,
  camera: THREE.PerspectiveCamera
) {
  const monitor = character?.getObjectByName("Plane004")?.children.find(
    (child) => (child as THREE.Mesh<THREE.BufferGeometry, THREE.Material>).material?.name === "Material.027"
  ) as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> | undefined;
  const screenLight = character?.getObjectByName("screenlight") as typeof monitor;
  const neckBone = character?.getObjectByName("spine005");
  if (!monitor || !screenLight || !neckBone || !character) return;
  for (const part of monitor.parent?.children ?? []) {
    const material = (part as THREE.Mesh<THREE.BufferGeometry, THREE.Material>).material;
    material.transparent = true;
    material.opacity = 0;
  }
  monitor.material.color.set("#fff");
  screenLight.material.transparent = true;
  screenLight.material.opacity = 0;
  screenLight.material.emissive.set("#c8bfff");
  gsap.timeline({ repeat: -1, yoyo: true })
    .to(screenLight.material, { emissiveIntensity: 5, duration: 1.3 })
    .to(screenLight.material, { emissiveIntensity: 3, duration: 0.8 });

  const tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-section",
      start: "center 55%",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl3 = gsap.timeline({
    scrollTrigger: {
      trigger: ".whatIDO",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  tl1
    .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
    .to(camera.position, { z: 22 }, 0)
    .fromTo(".character-model", { x: 0 }, { x: "-49vw", duration: 1 }, 0)
    .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
    .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
    .fromTo(".about-me", { y: "-10%" }, { y: "0%" }, 0);

  tl2
    .to(
      camera.position,
      { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" },
      0
    )
    .to(".character-model", { x: "-52vw", delay: 2, duration: 5 }, 0)
    .to(character.rotation, { y: 0.92, x: 0.12, delay: 3, duration: 3 }, 0)
    .to(neckBone.rotation, { x: 0.6, delay: 2, duration: 3 }, 0)
    .to(monitor.material, { opacity: 1, duration: 0.8, delay: 3.2 }, 0)
    .to(screenLight.material, { opacity: 1, duration: 0.8, delay: 4.5 }, 0)
    .fromTo(
      monitor.position,
      { y: -10, z: 2 },
      { y: 0, z: 0, delay: 1.5, duration: 3 },
      0
    );

  tl3
    .fromTo(
      ".character-model",
      { y: "0%" },
      { y: "-110vh", duration: 4, ease: "none", delay: 1 },
      0
    )
    .to(character.rotation, { x: -0.04, duration: 2, delay: 1 }, 0);
}

function setAllTimeline() {
  if (prefersReducedMotion()) {
    /* Both timelines below are pure entrances — a spine that draws itself
       down the career list, and cards that rise as they enter. Their finished
       state is the whole content, so it is applied directly.

       .career-dot is the exception worth naming: its pulse is a CSS keyframe
       (Career.css) set to `infinite`, and the animated path relies on the
       tween below to hand it an iteration count of 1 to settle it. Nothing
       hands it anything here, so index.css stops it in the same media query
       that got us into this branch. */
    gsap.set(".career-timeline", { maxHeight: "100%", opacity: 1 });
    gsap.set(".career-info-box", { opacity: 1 });
    gsap.set([".certs-section h2", ".certs-lede", ".certs-card"], {
      opacity: 1,
      y: 0,
    });
    gsap.set(".certs-standalone", { opacity: 1 });
    return;
  }

  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".career-section",
      start: "top 50%",
      end: "bottom 30%",
      scrub: 1.5,
      invalidateOnRefresh: true,
    },
  });
  careerTimeline
    .fromTo(
      ".career-timeline",
      { maxHeight: "0%" },
      { maxHeight: "100%", duration: 1, ease: "none" },
      0
    )

    .fromTo(
      ".career-timeline",
      { opacity: 0 },
      { opacity: 1, duration: 0.2 },
      0
    )
    .fromTo(
      ".career-dot",
      { animationIterationCount: "infinite" },
      {
        animationIterationCount: "1",
        delay: 0.3,
        duration: 0.1,
      },
      0
    );

  /* Certifications: plays once on enter rather than scrubbing.

     The career timeline is scrubbed because its lit spine is meant to track
     the reader's position. This section is a reference table someone scrolls
     back up to re-read, and tying opacity to scroll position would fade a
     card out from under them while they were reading it. */
  const certsTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".certs-section",
      start: "top 68%",
      once: true,
    },
  });
  certsTimeline
    .fromTo(
      ".certs-section h2",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
      0
    )
    .fromTo(
      ".certs-lede",
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      0.12
    )
    .fromTo(
      ".certs-card",
      { opacity: 0, y: 34 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.11, ease: "power2.out" },
      0.2
    )
    .fromTo(
      ".certs-standalone",
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      0.55
    );
}
