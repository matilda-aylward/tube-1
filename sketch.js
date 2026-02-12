function setup() {
    createCanvas(840, 800);
    rectMode(CENTER);
}

function draw() {
    background(220);
    
fill(255, 57, 18);
    noStroke();
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
            if (j==1 || j==4 || j==9 || j==13 || j==18) {
        rect(-180+240*i, 20+40*j, 120, 40)
            } else {//nothing happens
            }
    }}
    for (let i=0; i<7; i++) {
        for (let j=0; j<22; j++) {
                if (j==2 || j==5 || j==7 || j==10 || j==15 || j==20) {
            rect(-60+240*i, 20+40*j, 120, 40)
                } else {//nothing happens
                }
}}



fill(82, 26, 15);
    noStroke();
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
            if (j==3 || j==5 || j==8 || j==12 || j==15) {//nothing happens
        rect(-180+240*i, 20+40*j, 120, 40)
            } else {
            }
    }}
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
                if (j==1 || j==9 || j==11 || j==14 || j==18 || j==20) {
            rect(-60+240*i, 20+40*j, 120, 40)
                } else {//nothing happens
                }
}}


fill(166, 112, 27);
    noStroke();
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
            if (j==2 || j==6 || j==11 || j==14 || j==17 || j==20) {//nothing happens
        rect(-180+240*i, 20+40*j, 120, 40)
            } else {
            }
    }}
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
                if (j==0 || j==3 || j==8 || j==12 || j==16 || j==19) {
            rect(-60+240*i, 20+40*j, 120, 40)
                } else {//nothing happens
                } 
}}


fill(18, 12, 4);
    noStroke();
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
            if (j==0 || j==7 || j==10 || j==16 || j==19) {//nothing happens
        rect(-180+240*i, 20+40*j, 120, 40)
            } else {
            }
    }}
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
                if (j==4 || j==6 || j==13 || j==17) {
            rect(-60+240*i, 20+40*j, 120, 40)
                } else {//nothing happens
                } 
}}





fill(255, 57, 18, 50);
    noStroke();
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
            if (j==1 || j==4 || j==9 || j==13 || j==18) {
        rect(-180+240*i, 20+40*j, mouseX, mouseY)
        rect(-140+240*i, 20+40*j, mouseX, mouseY)
        rect(-220+240*i, 20+40*j, mouseX, mouseY)
            } else {//nothing happens
            }
    }}
    for (let i=0; i<7; i++) {
        for (let j=0; j<22; j++) {
                if (j==2 || j==5 || j==7 || j==10 || j==15 || j==20) {
            rect(-60+240*i, 20+40*j, mouseX, mouseY)
            rect(-20+240*i, 20+40*j, mouseX, mouseY)
            rect(-100+240*i, 20+40*j, mouseX, mouseY)
                } else {//nothing happens
                }
}}



fill(82, 26, 15, 50);
    noStroke();
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
            if (j==3 || j==5 || j==8 || j==12 || j==15) {//nothing happens
                rect(-180+240*i, 20+40*j, mouseX, mouseY)
        rect(-140+240*i, 20+40*j, mouseX, mouseY)
        rect(-220+240*i, 20+40*j, mouseX, mouseY)
            } else {
            }
    }}
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
                if (j==1 || j==9 || j==11 || j==14 || j==18 || j==20) {
            rect(-60+240*i, 20+40*j, mouseX, mouseY)
             rect(-20+240*i, 20+40*j, mouseX, mouseY)
            rect(-100+240*i, 20+40*j, mouseX, mouseY)
                } else {//nothing happens
                }
}}


fill(166, 112, 27, 50);
    noStroke();
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
            if (j==2 || j==6 || j==11 || j==14 || j==17 || j==20) {//nothing happens
                rect(-180+240*i, 20+40*j, mouseX, mouseY)
        rect(-140+240*i, 20+40*j, mouseX, mouseY)
        rect(-220+240*i, 20+40*j, mouseX, mouseY)
            } else {
            }
    }}
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
                if (j==0 || j==3 || j==8 || j==12 || j==16 || j==19) {
            rect(-60+240*i, 20+40*j, mouseX, mouseY)
             rect(-20+240*i, 20+40*j, mouseX, mouseY)
            rect(-100+240*i, 20+40*j, mouseX, mouseY)
                } else {//nothing happens
                } 
}}


fill(18, 12, 4, 50);
    noStroke();
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
            if (j==0 || j==7 || j==10 || j==16 || j==19) {//nothing happens
               rect(-180+240*i, 20+40*j, mouseX, mouseY)
        rect(-140+240*i, 20+40*j, mouseX, mouseY)
        rect(-220+240*i, 20+40*j, mouseX, mouseY)
            } else {
            }
    }}
    for (let i=0; i<7; i++) {
        for (let j=0; j<20; j++) {
                if (j==4 || j==6 || j==13 || j==17) {
            rect(-60+240*i, 20+40*j, mouseX, mouseY)
             rect(-20+240*i, 20+40*j, mouseX, mouseY)
            rect(-100+240*i, 20+40*j, mouseX, mouseY)
                } else {//nothing happens
                } 
}}

}

