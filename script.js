let scene;
let bulletList = []
let camera;
let cameraposition;
let camerarotation;
let sound;
let ak47;

window.addEventListener("DOMContentLoaded",function() {
    scene = document.querySelector("a-scene")
    camera = document.querySelector("a-camera")
    sound = document.getElementById("shoot");
    ak47 = new Gun();
    loop()

})

function loop(currentTime) {

    ak47.update(currentTime);
    requestAnimationFrame(loop)
}