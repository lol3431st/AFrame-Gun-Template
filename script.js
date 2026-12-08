let scene;
let bulletList = []
let camera;
let cameraposition;
let camerarotation;
let sound;
let ak47;
let mouseHeldDown = false;
let debounce = 60;
let lastTime = 0;
const RPM = 750
let firemode = "Full Auto"
window.addEventListener("DOMContentLoaded",function() {
    scene = document.querySelector("a-scene")
    camera = document.querySelector("a-camera")
    sound = document.getElementById("shoot");
    ak47 = document.getElementById("ak47gun")
    loop()

})

document.addEventListener("mousedown", function() {
    mouseHeldDown = true;
    
    
}) 

document.addEventListener("keydown", (e) => {
    if (e.key == "b") {
        if (firemode == "Full Auto") {
            firemode = "Semi Auto"
        } else {
            firemode = "Full Auto"
        }
    }
})
document.addEventListener("mouseup", function() {
    mouseHeldDown = false;
    debounce = 0;
    
}) 
function loop(currentTime) {
    if (!lastTime) lastTime = currentTime;
    const deltaTime = (currentTime - lastTime) / 1000;
  lastTime = currentTime;
  console.log()
    cameraposition = camera.getAttribute("position");
    camerarotation = camera.getAttribute("rotation");

    if (mouseHeldDown) {
        if (firemode == "Semi Auto") {
        mouseHeldDown = false;
    }
        debounce -= (RPM/60)*(deltaTime*60);
        if (debounce < 1) {
            debounce += 60;
            bulletList.push(new Bullet(cameraposition.x, cameraposition.y, cameraposition.z, 50, {pitch:camerarotation.y, yaw:camerarotation.x}))
            ak47.components.sound.playSound();
            console.log("shoot!")
        }
        
    }

    requestAnimationFrame(loop)
}