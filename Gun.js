class Gun {
    constructor() {
        this.RPM = 750
        this.firemode = "Full Auto"
        this.mouseHeldDown = false;
        this.debounce = 60;
        this.lastTime = 0;

        this.bulletsShotPerCycle = 0;
        

        this.obj = document.createElement("a-entity");
    this.obj.setAttribute("gltf-model", "#ak47")
    this.obj.setAttribute("id", "ak47gun")
    this.obj.setAttribute("sound", "src: #shoot; poolSize: 30; volume: 1")
    this.obj.setAttribute("position", "0 -0.5 3")
    this.obj.setAttribute("rotation", "0 90 0")
    camera.append(this.obj)

document.addEventListener("mousedown", () => {
    this.mouseHeldDown = true;
    
}) 

document.addEventListener("keydown", (e) => {
    if (e.key == "b") {

        if (this.firemode == "Full Auto") {
            this.firemode = "Semi Auto"
        } else if (this.firemode == "Semi Auto") {
            this.firemode = "Burst"
        } else if (this.firemode == "Burst") {
            this.firemode = "Full Auto" 
        }
        console.log(this.firemode)
    }
})
document.addEventListener("mouseup", () => {
    this.mouseHeldDown = false;
    this.debounce = 0;
    
}) 
    }

    


    update(currentTime) {
        if (!this.lastTime) this.lastTime = currentTime;
        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        console.log()
        cameraposition = camera.getAttribute("position");
        camerarotation = camera.getAttribute("rotation");
        
        console.log(this.mouseHeldDown)
        if (this.mouseHeldDown) {
        console.log("shoot!")
        

        if (this.firemode == "Semi Auto") {
        this.mouseHeldDown = false;
        }
        if (this.firemode == "Burst") {
            if (this.bulletsShotPerCycle >= 3) {
                this.mouseHeldDown = false;
                this.bulletsShotPerCycle = 0;
            } else {
                this.mouseHeldDown = true;
            }
        }
        
        this.debounce -= (this.RPM/60)*(deltaTime*60);
        if (this.debounce < 1) {
            this.debounce += 60;
            this.fire();
            console.log("shoot!")
        }
        
    }}

    fire() {
            bulletList.push(new Bullet(cameraposition.x, cameraposition.y, cameraposition.z, 50, {pitch:camerarotation.y, yaw:camerarotation.x}))
            this.obj.components.sound.playSound();    
            if (this.firemode == "Burst") {
            this.bulletsShotPerCycle++;
            console.log(this.bulletsShotPerCycle)
        }  
    };
    
}