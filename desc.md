THIS IS BACKUP!!!!! (AR CAMERA)
  
  -- update: ar camera is latest and functional (but no buttons and not yet engaging)
  -- camera only
  -- check quiz: https://glitch.com/edit/#!/incredible-opaque-screwdriver
  -- all assets: https://glitch.com/edit/#!/heartbreaking-unequaled-quokka
  
  complete code: https://glitch.com/edit/#!/silver-ambitious-paperback
  
  <!DOCTYPE html>
<html lang="en">
  <head>
    <title>AR Scene with Quiz</title>
    <meta charset="utf-8" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1, maximum-scale=1"
    />
    <script src="https://aframe.io/releases/0.8.0/aframe.min.js"></script>
    <script src="https://cdn.rawgit.com/jeromeetienne/AR.js/1.6.0/aframe/build/aframe-ar.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/aframe-gesture-controls/dist/aframe-gesture-controls.min.js"></script>
    <link
      href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap"
      rel="stylesheet"
    />
    <style>
      body {
        margin: 0;
        font-family: "Montserrat", sans-serif;
        background: linear-gradient(to bottom, #7c4c84, #562b5f);
        color: #ffffff;
        overflow: hidden;
      }

      .header {
        position: fixed;
        top: 0;
        width: 100%;
        background-color: #7d4b8c;
        color: #ffd700;
        text-align: center;
        font-size: 2rem;
        font-weight: 700;
        padding: 20px 0;
        z-index: 1000;
      }

      .switch-container {
        position: fixed;
        top: 80px;
        width: 100%;
        display: flex;
        justify-content: space-around;
        align-items: center;
        z-index: 1001;
      }

      .switch-label {
        display: flex;
        align-items: center;
        gap: 10px;
        color: white;
        font-size: 1rem;
      }

      .switch-toggle input[type="checkbox"] {
        width: 40px;
        height: 20px;
        appearance: none;
        background: #ccc;
        border-radius: 10px;
        position: relative;
        cursor: pointer;
        outline: none;
        transition: 0.2s ease-in-out;
      }

      .switch-toggle input[type="checkbox"]:checked {
        background: #ffd700;
      }

      .switch-toggle input[type="checkbox"]::before {
        content: "";
        position: absolute;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: white;
        top: 2px;
        left: 2px;
        transition: 0.2s ease-in-out;
      }

      .switch-toggle input[type="checkbox"]:checked::before {
        left: 22px;
      }

      .info-button,
      .pan-button {
        background-color: #f8c8dc;
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        font-size: 1.5rem;
        text-align: center;
        line-height: 40px;
        cursor: pointer;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
      }

      .info-button:hover,
      .pan-button:hover {
        background-color: #f4a3c1;
      }

      .info-manual {
        position: fixed;
        top: 150px;
        left: 50%;
        transform: translateX(-50%);
        background-color: #fff;
        border: 2px solid #7d4b8c;
        border-radius: 10px;
        padding: 20px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
        z-index: 1002;
        display: none;
        width: 80%;
        text-align: center;
        font-size: 1rem;
        line-height: 1.5;
      }

      .quiz-button,
      .video-button {
        position: fixed;
        bottom: 15px;
        width: 40%;
        max-width: 200px;
        padding: 12px;
        font-size: 1.2rem;
        border-radius: 25px;
        text-align: center;
        z-index: 1001;
      }

      .quiz-button {
        left: 10%;
        background: #562b5f;
        color: #ffffff;
      }

      .video-button {
        right: 10%;
        background: #ffd700;
        color: #562b5f;
      }

      a-scene {
        width: 100vw;
        height: 100vh;
        position: relative;
        z-index: 1;
      }
    </style>
  </head>
  <body>
    <div class="header">AR Camera</div>

    <div class="switch-container">
      <button class="info-button" onclick="toggleInfo()">i</button>
      <label class="switch-label">
        <span>Label</span>
        <div class="switch-toggle">
          <input id="labelToggle" type="checkbox" onchange="toggleLabeling()" />
        </div>
      </label>
      <button class="pan-button" onclick="togglePanMode()">P</button>
    </div>

    <div id="infoManual" class="info-manual">
      <p><strong>Gesture Manual:</strong></p>
      <ul>
        <li>Rotate: Touch and drag the model.</li>
        <li>Zoom: Pinch in or out with two fingers.</li>
        <li>Pan: Turn on the pan mode and drag the screen.</li>
      </ul>
    </div>

    <a-scene
      id="ar-scene"
      embedded
      arjs="sourceType: webcam; debugUIEnabled: false;"
    >
      <a-marker-camera
        id="marker-camera"
        type="pattern"
        url="https://cdn.glitch.global/c77a983d-cb5d-4c50-bb6a-0301f24cd1cc/418c9d09-ea8f-42a9-a6b8-65fe2a5baa88_pattern-marker%20(3).patt?v=1735575308399"
      >
        <a-entity
          gltf-model="https://cdn.glitch.global/c77a983d-cb5d-4c50-bb6a-0301f24cd1cc/SKULL%203D.glb?v=1735542854531"
          position="0 0.5 0"
          scale="0.3 0.3 0.3"
          rotation="-90 0 0"
        >
        </a-entity>
      </a-marker-camera>
    </a-scene>

    <button class="quiz-button" onclick="showScene('quiz-section')">Quiz</button>
    <button class="video-button" onclick="alert('Video Coming Soon')">
      Video
    </button>

    <script>
      function toggleInfo() {
        const infoPopup = document.getElementById("infoManual");
        infoPopup.style.display =
          infoPopup.style.display === "block" ? "none" : "block";
      }

      function toggleLabeling() {
        alert("Label toggled! (Functionality not yet implemented)");
      }

      function togglePanMode() {
        alert("Pan mode toggled! (Functionality not yet implemented)");
      }
    </script>
  </body>
</html>
