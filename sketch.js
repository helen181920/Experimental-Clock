let shortAngle = 0;
let longAngle = 0;

function setup() {
  createCanvas(900, 600);
  angleMode(DEGREES);
}

function draw() {
  background("#E2C28E");

  noStroke();
  lampstand9();
  
//WATCHES
  if (mouseX >= 450) {
    watch9();
  } 
  else if (mouseX < 450 && mouseY < 300) {
    watch12();
  }
  
function watch9() {
  push();
  rotate(45);
  fill("red");
  circle(300, 200, 80);
  rect(275, 30, 50, 400, 20);
  fill("white");
  circle(300, 200, 60);
  pop();
}
  
function watch12() {
  push();
  rotate(60);
  fill("red");
  circle(300, 200, 80);
  rect(275, 30, 50, 400, 20);
  fill("white");
  circle(300, 200, 60);
  pop();
}

  //lamp stand
  function lampstand9() {
  fill("#D39CDB");
  circle (10,20,340);
  fill("#E1BCD2");
  circle (1,11,335);
  }
  

  //laptop
  function laptop9(){
  fill("#777B7E");
  rect(220,160,560,350,10);
  fill("silver");
  rect(210,150,560,350,10);
  //apple? 
  fill("black");
  circle (480,315,97);
  fill("silver");
  circle (540,315,80);
  fill("black");
  ellipse(480,255,9,17);
  // fill("black");
  // rect(228,180,500,200);
  fill("black");
  }

  function laptop12(){
     fill("#777B7E");
    rect(220,-70,560,350,10);
    fill("silver");
    rect(210,-80,560,350,10);
    fill("black");
    rect(250,-270,485,350,10);
    noFill();
    rect(450,200,80,30);
  }

  if (mouseX < 450) {
  // Stage 1
  laptop9();
} else if (mouseX >= 450 && mouseY <= 160) {
  // Stage 2
  laptop12();
  food();
} else if (mouseX >= 450 && mouseY > 160) {
  // Stage 3
  laptop12();
  sketchbook();
}
  
//FOOD
  function food(){
    fill("#d3d3d3");
  circle(500,600,450);
    
  push();
  stroke("#ACADAC");
  strokeWeight(5);
  noFill();
  circle(500,600,400);
  pop();
  
  fill("#997950");
  ellipse(510,580,400,160,30);
  //egg
  fill("white");
  ellipse (530,580,310,130,20);
  circle (410,540,60);
  circle (380,570,90);
  circle (370,570,80);
  fill("#f6cd0b");
  circle(530,580,100);
  fill("#FFFFBF")
  ellipse(510,555,20,10);
  //bites
  fill ("#d3d3d3");
  circle(400,510,30);
  circle(430,505,30);
  circle(380,520,30);
    
// STRAWBERRY FUNCTION (Used chatGPT for calculating strawberry shape)
function strawberry(x, y, size, angle) {
  push();
  translate(x, y);
  rotate(angle);
  scale(size);
  fill(220, 38, 38);
  noStroke();
  beginShape();
  // top
  bezierVertex(0, 0);
  // right side
  bezierVertex(0.7, 0);
  bezierVertex(0.9, 0.8);
  bezierVertex(0, 1.7);
  // bottom
  bezierVertex(-0.1, 1.8);
  bezierVertex(-0.3, 1.8);
  bezierVertex(-0.5, 1.5);
  // left side
  bezierVertex(-0.9, 0.8);
  bezierVertex(-0.7, 0);
  bezierVertex(0, 0);
  endShape();
  pop();
}

// STRAWBERRIES
  strawberry(430, 410, 55, -0.2);
  strawberry(500, 380, 65, 0.1);
  strawberry(570, 405, 55, 0.25);
  }

//SKETCHBOOK
  function sketchbook() {
    fill("black");
  rect(180,400,670,400,10);
  fill("white");
  rect(200,420,620,590);
  fill("#E2C28E");
  rect(485,400,5,590);
  stroke("black");
  strokeWeight(5);
  line(495,450,480,450);
  line(495,500,480,500);
  line(495,550,480,550);
  line(495,600,480,600);
  //pencil
    push();
  noStroke();
  fill("yellow");
  rotate(20);
  rect(510,290,23,300,10);
  fill("black");
  rect(270, 520, 15, 10);
    pop();
  }

  //mug ROTATE
  function mug9(){
    noStroke();
  fill("green");
  circle(880,100, 200);
  rect(730,100,70,40,10);
  fill("#06402B");
  circle(880,100,180);
  fill("#6F4E37");
  circle(880,100,150);
  }

  if (mouseX >= 250 && mouseX <= 650 &&
    mouseY >= 100 && mouseY <= 300) {
  mug9();
}

//GLASSES
  if (mouseX < 450) {
  glasses9();
}
  function glasses9() {
  push();
  noFill();
  stroke(0);
  strokeWeight(4);
  // Left lens
  ellipse(305, 50, 180, 90);
  // Right lens
  ellipse(510, 50, 180, 90);
  //Bridge
  line(394,50,420,50);
  pop();
}

if (shortAngle >= 30 && shortAngle < 60) {
// 4 PM → 5 PM
  noStroke();
  fill(255, 140, 50, 70);
  rect(0, 0, width, height);
}

else if (shortAngle >= 60 && shortAngle < 90) {
// 5 PM → 6 PM
  noStroke();
  fill(10, 25, 90, 140);
  rect(0, 0, width, height);

// LAMP 
   fill(255, 230, 80, 30);
  ellipse(0, 0, 1000, 1000);

  fill(255, 230, 80, 35);
  ellipse(0, 0, 750, 750);

  fill(255, 230, 80, 45);
  ellipse(0, 0, 500, 500);

  fill(255, 230, 80, 60);
  ellipse(0, 0, 300, 300);
}
  
//CLOCK
// Center of the clock
  let centerX = 450;
  let centerY = 300;

  // Find the angle from the center to the mouse
  shortAngle = atan2(mouseY - centerY, mouseX - centerX);

  // Long hand follows the short hand
  // but moves more slowly
  longAngle += (shortAngle - longAngle) * 0.03;

  // Clock circle
  noFill();
  stroke(225);
  strokeWeight(3);
  ellipse(centerX, centerY, 200, 200);

  // SHORT HAND
  push();
  translate(centerX, centerY);
  rotate(shortAngle);
  strokeWeight(8);
  line(0, 0, 120, 0);
  pop();

  // LONG HAND
  push();
  translate(centerX, centerY);
  rotate(longAngle);
  strokeWeight(4);
  line(0, 0, 170, 0);
  pop();

  // Center dot
  fill(225);
  noStroke();
  ellipse(centerX, centerY, 15, 15);

 }


// my idea was to create a desk and show how time changes what happens on it though out the day. the hands of the clock follow the mouse to show how time can go fast and slow and revisit times of the past and future as we think of it. As the hands of the clock turn while the mouse move, the scenes change slightly. When the clock goes to around 4 or 5, theres an orange hue that goes on top of the screen to represent sunset and then at around 6, it becomes night. 