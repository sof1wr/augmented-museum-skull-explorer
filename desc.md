THIS IS BACKUP!!!!! (AR CAMERA)
  
  -- update: ar camera is latest and functional (but no buttons and not yet engaging)
  -- camera only
  -- check quiz: https://glitch.com/edit/#!/incredible-opaque-screwdriver
  -- all assets: https://glitch.com/edit/#!/heartbreaking-unequaled-quokka
  
  complete code: https://glitch.com/edit/#!/silver-ambitious-paperback
  
  <!DOCTYPE html>
<html lang="en">
  <head>
    <title>AR Debugging</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <script src="https://aframe.io/releases/1.3.0/aframe.min.js"></script>
    <script src="https://cdn.jsdelivr.net/gh/jeromeetienne/ar.js/aframe/build/aframe-ar.min.js"></script>
  </head>
  <body>
    <a-scene
      embedded
      arjs="sourceType: webcam; debugUIEnabled: true;"
    >
      <!-- Use a default marker for testing -->
      <a-marker-camera preset="hiro" emitevents="true">
        <a-entity
          id="3d-model"
          gltf-model="https://cdn.glitch.global/c77a983d-cb5d-4c50-bb6a-0301f24cd1cc/asset.glb"
          position="0 0.5 0"
          scale="0.3 0.3 0.3"
          visible="false"
        ></a-entity>
      </a-marker-camera>

      <script>
        const marker = document.querySelector("a-marker-camera");
        const model = document.getElementById("3d-model");

        marker.addEventListener("markerFound", () => {
          console.log("Marker found!");
          model.setAttribute("visible", "true");
        });

        marker.addEventListener("markerLost", () => {
          console.log("Marker lost!");
          model.setAttribute("visible", "false");
        });

        console.log("Script loaded. Waiting for marker detection...");
      </script>
    </a-scene>
  </body>
</html>

-----------------------------------------------------------------------------------------------------------

<!DOCTYPE html>
<html lang="en">
  <head>
    <title>AR Camera</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />

    <script src="https://aframe.io/releases/0.8.0/aframe.min.js"></script>
    <script src="https://cdn.rawgit.com/jeromeetienne/AR.js/1.6.0/aframe/build/aframe-ar.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/hammer.js/2.0.8/hammer.min.js"></script>
  </head>
  <body>
    <!-- Slider for scaling -->
    <input
      id="scale-slider"
      type="range"
      min="0.5"
      max="2"
      step="0.1"
      value="1"
      style="
        position: absolute;
        top: 50%;
        left: 10px;
        z-index: 1000;
        transform: rotate(-90deg);
      "
    />

    <a-scene
      embedded
      arjs="sourceType: webcam; debugUIEnabled: false; trackingMethod: best; smooth: true; smoothCount: 5; smoothTolerance: 0.01; smoothThreshold: 2;"
    >
      <!-- Marker 1 -->
      <a-marker
        id="marker1"
        type="pattern"
        url="https://cdn.glitch.global/c77a983d-cb5d-4c50-bb6a-0301f24cd1cc/marker.patt?v=1736055265031"
      >
        <a-entity
          id="skull-model"
          gltf-model="https://cdn.glitch.global/c77a983d-cb5d-4c50-bb6a-0301f24cd1cc/asset.glb?v=1736055281951"
          position="0 0.8 0"
          scale="1 1 1"
          rotation="-90 0 0"
          class="interactive"
        ></a-entity>
      </a-marker>

      <!-- Marker 2 -->
      <a-marker
        id="marker2"
        type="pattern"
        url="https://cdn.glitch.global/c77a983d-cb5d-4c50-bb6a-0301f24cd1cc/418c9d09-ea8f-42a9-a6b8-65fe2a5baa88_pattern-marker%20(3).patt?v=1735575308399"
      >
        <a-box
          id="box"
          position="0 0.5 0"
          rotation="0 45 0"
          scale="1 1 1"
          color="blue"
          class="interactive"
        ></a-box>
      </a-marker>

      <!-- Camera -->
      <a-entity camera></a-entity>
    </a-scene>

    <script>
      // Scaling Feature
      const scaleSlider = document.getElementById("scale-slider");
      scaleSlider.addEventListener("input", () => {
        const scaleValue = scaleSlider.value;
        document.querySelectorAll(".interactive").forEach((model) => {
          model.setAttribute(
            "scale",
            `${scaleValue} ${scaleValue} ${scaleValue}`
          );
        });
      });

      // Gesture Handling
      const models = document.querySelectorAll(".interactive");

      models.forEach((model) => {
        let isDragging = false;
        let lastTouchPosition = { x: 0, y: 0 };

        const hammer = new Hammer(document.querySelector("a-scene"));
        hammer.get("rotate").set({ enable: true });
        hammer
          .get("pan")
          .set({ enable: true, direction: Hammer.DIRECTION_ALL });

        // Handle pinch-twist rotation (slower multiplier)
        hammer.on("rotatemove", (ev) => {
          const currentRotation = model.getAttribute("rotation");
          const newRotationY = currentRotation.y + ev.rotation * 0.01; // Reduced multiplier for slower rotation
          model.setAttribute(
            "rotation",
            `${currentRotation.x} ${newRotationY} ${currentRotation.z}`
          );
        });

        // Handle single-finger swipe for logical and smoother rotation
        hammer.on("panstart", (ev) => {
          isDragging = true;
          lastTouchPosition = { x: ev.center.x, y: ev.center.y };
        });

        hammer.on("panmove", (ev) => {
          if (isDragging) {
            const deltaX = ev.center.x - lastTouchPosition.x;
            const deltaY = ev.center.y - lastTouchPosition.y;

            const currentRotation = model.getAttribute("rotation");

            // Logical rotation mapping:
            const newRotationX = currentRotation.x - deltaY * 0.2; // Faster vertical rotation
            const newRotationY = currentRotation.y + deltaX * 0.2; // Faster horizontal rotation
            const newRotationZ = currentRotation.z + (deltaX - deltaY) * 0.1; // Diagonal spin effect

            model.setAttribute(
              "rotation",
              `${newRotationX.toFixed(2)} ${newRotationY.toFixed(
                2
              )} ${newRotationZ.toFixed(2)}`
            );

            lastTouchPosition = { x: ev.center.x, y: ev.center.y };
          }
        });

        hammer.on("panend", () => {
          isDragging = false;
        });
      });
    </script>
  </body>
</html>

ppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppp

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Interactive Buttons</title>
  <link rel="stylesheet" href="styles.css"> <!-- Link to your updated CSS file -->
</head>
<body>

  <!-- Header -->
  <header>Interactive 3D Model</header>

  <!-- Collapsible Info Button -->
  <div id="info-button">i</div>
  <div id="info-content" style="display: none; position: fixed; top: 60px; left: 10px; background: white; color: black; padding: 10px; z-index: 1100; border-radius: 5px;">
    <h3>Gestures Manual</h3>
    <p>Here is the content for the gestures manual. Users can refer to this for guidance.</p>
  </div>

  <!-- Toggle Label Button -->
  <div id="toggle-label">
    <span>Label</span>
    <div class="toggle-switch" id="label-toggle"></div>
  </div>

  <!-- Animation Button -->
  <div id="animation-button">P</div>
  <div id="animation-content" style="display: none; position: fixed; top: 60px; right: 10px; background: white; color: black; padding: 10px; z-index: 1100; border-radius: 5px;">
    <video id="animation-video" width="320" height="240" controls>
      <source src="animation.mp4" type="video/mp4">
      Your browser does not support the video tag.
    </video>
  </div>

  <!-- Main 3D Model Section -->
  <a-scene>
    <!-- Add your 3D model and labels here -->
  </a-scene>

  <!-- Quiz Button -->
  <button class="quiz-button" onclick="showQuiz()">Start Quiz</button>

  <script>
    // Toggle visibility for the info button
    const infoButton = document.getElementById('info-button');
    const infoContent = document.getElementById('info-content');
    infoButton.addEventListener('click', () => {
      if (infoContent.style.display === 'none') {
        infoContent.style.display = 'block';
      } else {
        infoContent.style.display = 'none';
      }
    });

    // Toggle functionality for the label toggle button
    const labelToggle = document.getElementById('label-toggle');
    labelToggle.addEventListener('click', () => {
      labelToggle.classList.toggle('active');
      const isActive = labelToggle.classList.contains('active');
      // Add functionality to show/hide labels on the 3D model
      console.log(isActive ? 'Labels ON' : 'Labels OFF');
    });

    // Toggle visibility for the animation button
    const animationButton = document.getElementById('animation-button');
    const animationContent = document.getElementById('animation-content');
    animationButton.addEventListener('click', () => {
      if (animationContent.style.display === 'none') {
        animationContent.style.display = 'block';
      } else {
        animationContent.style.display = 'none';
      }
    });

    // Function to show the quiz section
    function showQuiz() {
      const quiz = document.getElementById('quiz');
      quiz.style.display = 'block';
    }
  </script>
</body>
</html>
