import "aframe";

const modelUrl = (file) => `${import.meta.env.BASE_URL}models/${file}`;

export default function ForestVR() {
  return (
    <a-scene embedded fog="type: linear; color: #c8e4de; near: 12; far: 58" renderer="colorManagement: true; physicallyCorrectLights: true" loading-screen="dotsColor: #34d399; backgroundColor: #0f172a">
      {/* Sky */}
      <a-sky color="#8fd3f4"></a-sky>
      <a-light type="hemisphere" color="#e0f6ff" groundColor="#4a6f42" intensity="1.2"></a-light>
      <a-light type="directional" position="-6 10 4" intensity="1.4" cast-shadow="true"></a-light>

      {/* Ground */}
      <a-plane
        rotation="-90 0 0"
        width="100"
        height="100"
        color="#537d45"
        material="roughness: 1; metalness: 0"
      ></a-plane>

      {/* Tree 1 */}
      <a-gltf-model
        src={modelUrl("tree.glb")}
        position="-10 0 -12"
        scale="0.15 0.15 0.15"
      ></a-gltf-model>

      {/* Tree 2 */}
      <a-gltf-model
        src={modelUrl("tree.glb")}
        position="10 0 -15"
        scale="0.15 0.15 0.15"
      ></a-gltf-model>

      {/* Tree 3 */}
      <a-gltf-model
        src={modelUrl("tree.glb")}
        position="-18 0 -25"
        scale="0.15 0.15 0.15"
      ></a-gltf-model>

      {/* Tree 4 */}
      <a-gltf-model
        src={modelUrl("tree.glb")}
        position="18 0 -28"
        scale="0.15 0.15 0.15"
      ></a-gltf-model>

      {/* Tree 5 */}
      <a-gltf-model
        src={modelUrl("tree.glb")}
        position="0 0 -35"
        scale="0.15 0.15 0.15"
      ></a-gltf-model>

      {/* Bench */}
      <a-gltf-model
        src={modelUrl("wooden_bench.glb")}
        position="0 0 -6"
        scale="0.01 0.01 0.01"
      ></a-gltf-model>

      {/* Dog */}
      <a-gltf-model
        src={modelUrl("dog.glb")}
        position="2 0 -5"
        scale="0.06 0.06 0.06"
        rotation="0 -45 0"
      ></a-gltf-model>

      {/* Title */}
      <a-text
        value="Vision-X Therapy"
        position="0 4 -6"
        align="center"
        color="white"
        width="10"
      ></a-text>

      <a-entity position="-8 7 -28" animation="property: position; to: 8 7 -28; dir: alternate; dur: 26000; loop: true; easing: easeInOutSine">
        <a-sphere radius="1.2" color="#f8fafc" opacity="0.8"></a-sphere><a-sphere position="1.3 0.1 0" radius="0.9" color="#f8fafc" opacity="0.8"></a-sphere>
      </a-entity>
      <a-entity position="4 5 -22" animation="property: position; to: -7 5.4 -22; dir: alternate; dur: 21000; loop: true; easing: easeInOutSine">
        <a-sphere radius="0.9" color="#ffffff" opacity="0.72"></a-sphere><a-sphere position="0.9 0 0" radius="0.7" color="#ffffff" opacity="0.72"></a-sphere>
      </a-entity>
      <a-sphere position="-3 3 -10" radius="0.07" color="#e8fff4" animation="property: position; to: -3 4.8 -10; dur: 4200; loop: true; easing: easeInOutSine"></a-sphere>
      <a-sphere position="4 2 -13" radius="0.05" color="#e8fff4" animation="property: position; to: 4 3.8 -13; dur: 5100; loop: true; easing: easeInOutSine"></a-sphere>
      <a-sphere position="0 3 -18" radius="0.06" color="#e8fff4" animation="property: position; to: 0 5 -18; dur: 4700; loop: true; easing: easeInOutSine"></a-sphere>
      <a-entity position="-5 5 -18" animation="property: position; to: 5 5.5 -18; dur: 7000; loop: true; easing: linear"><a-cone radius-bottom="0.08" radius-top="0" height="0.25" color="#1e293b"></a-cone></a-entity>

      {/* Camera */}
      <a-camera
        position="0 1.6 8"
        wasd-controls-enabled="true"
        look-controls="true"
      ></a-camera>
    </a-scene>
  );
}
