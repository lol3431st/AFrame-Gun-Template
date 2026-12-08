class Bullet {
    
    constructor(x,y,z,speed,rotationVector) {
        this.x = x;
        this.y = y;
        this.z = z;
        this.dx = -speed * Math.sin(rotationVector.pitch * (3.14/180))
        this.dy = speed * Math.sin(rotationVector.yaw * (3.14/180))
        this.dz = -speed * Math.cos(rotationVector.pitch * (3.14/180))
        this.rot = rotationVector;
        this.obj = document.createElement("a-sphere");
        this.obj.setAttribute("radius", 0.1)
        this.obj.setAttribute("dynamic-body", "shape: sphere;mass:1")
        
        this.obj.setAttribute("velocity", {x:this.dx,y:this.dy,z:this.dz})
        this.obj.setAttribute("position", {x:this.x,y:this.y,z:this.z})
        
        //console.log(rotationVector, {x:this.dx,y:this.dy,z:this.dz})
        scene.append(this.obj)
        //console.log(scene)
    }

    update() {
        this.x += this.dx;
        this.y += this.dy;
        this.z += this.dz;
        //this.obj.setAttribute("position", {x:this.x,y:this.y,z:this.z})
    }
}