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

