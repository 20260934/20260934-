let x1, y1, x2, y2;
let boatMoveX = 0; 

function setup() {
  createCanvas(600, 400);
}

function draw() {
  
  let t = frameCount * 0.05; 
  
  background('#FFDA6F');
  
  fill('#80C0FF');
  stroke('#80C0FF');
  rect(0, 0, 600, 150);

  noStroke();
  fill(100, 200, 50);
  arc(280, 170, 200, 150, radians(-180), radians(0));
  fill('#339933');
  arc(370, 170, 250, 200, radians(-180), radians(0));
  fill('#339933');
  arc(500, 170, 300, 280, radians(-180), radians(0));

  fill('#3399FF');
  triangle(0, 150, 0, 350, 700, 150);

  let waveY = sin(t) * 5; 
  stroke(255);
  strokeWeight(30);
  arc(10, 250 + waveY, 400, 200, radians(13), radians(150));
  arc(340, 190 + waveY, 555, 240, radians(-3), radians(145));
  
  fill(250);
  strokeWeight(2);
  line(10, 245 + waveY, 20, 240 + waveY);
  line(20, 240 + waveY, 30, 245 + waveY);
  line(50, 300 + waveY, 60, 295 + waveY);
  line(60, 295 + waveY, 70, 300 + waveY);
  line(200, 255 + waveY, 210, 250 + waveY);
  line(210, 250 + waveY, 220, 255 + waveY);
  line(270, 220 + waveY, 280, 215 + waveY);
  line(280, 215 + waveY, 290, 220 + waveY);
  line(350, 245 + waveY, 360, 240 + waveY);
  line(360, 240 + waveY, 370, 245 + waveY);
  line(150, 200 + waveY, 160, 195 + waveY);
  line(160, 195 + waveY, 170, 200 + waveY);
  line(450, 220 + waveY, 460, 215 + waveY);
  line(460, 215 + waveY, 470, 220 + waveY);

  let rColor = color(255, 50, 0);   
  let oColor = color(255, 130, 0);  
  let yColor = color(255, 220, 0);  
  let sunColor;
  
  let colorAmt = (sin(t * 0.7) + 1) / 2; 
  if (colorAmt < 0.5) {
    sunColor = lerpColor(rColor, oColor, colorAmt * 2);
  } else {
    sunColor = lerpColor(oColor, yColor, (colorAmt - 0.5) * 2);
  }
  
  let sunSize = 70 + sin(t * 2) * 8;
  fill(sunColor);
  noStroke();
  circle(50, 50, sunSize);
  
  stroke(sunColor);
  strokeWeight(10);
  let sunOffset = sin(t * 2) * 3;
  point(10 - sunOffset, 30 - sunOffset);
  point(13 - sunOffset, 80 + sunOffset);
  point(60 + sunOffset, 95 + sunOffset);
  point(95 + sunOffset, 60 + sunOffset);
  point(85 + sunOffset, 20 - sunOffset);
  point(45, 5 - sunOffset);
  
  let cloudX = (frameCount * 0.5) % 800 - 100; 
  fill(255);
  noStroke();
  ellipse(200 + cloudX, 70, 120, 30);
  arc(230 + cloudX, 80, 90, 30, radians(-40), radians(175));
  ellipse(370 + cloudX, 60, 110, 30);
  arc(410 + cloudX, 50, 105, 35, radians(-180), radians(100));
  

  boatMoveX += 1.5; 
  if (boatMoveX > 320) { 
    boatMoveX = -150; 
  }

  let doorOpenY = 0;
  if (boatMoveX > 40) {
    doorOpenY = (boatMoveX - 40) * 1.2; 
    if (doorOpenY > 60) doorOpenY = 60; 
  }
  
  let diagonalY = 0;
  let boatScale = 1.0; 
  let boatAlpha = 255; 

  if (boatMoveX > -150) {
    diagonalY = ((boatMoveX + 150) / 470) * -80; 
    boatScale = map(boatMoveX, -150, 320, 1.0, 0.3);
    
    if (boatMoveX > 40) {
      boatAlpha = map(boatMoveX, 40, 320, 255, 0);
    }
  }
  
  let boatWaveY = cos(t * 0.7) * 4; 

  noStroke();
  rectMode(CORNER);
  fill('#800000');
  rect(0, 140, 150, 30);   
  rect(450, 140, 150, 30); 
  
  fill('#990000');
  rect(0, 130, 150, 12);   
  rect(450, 130, 150, 12); 

  fill('#C00000');
  square(90, 110, 60);     
  square(450, 110, 60);    

  fill(255);
  rect(100, 85, 40, 25);   
  rect(460, 85, 40, 25);   
  
  fill('#000080');
  quad(95, 90, 145, 90, 135, 75, 105, 75);   
  quad(455, 90, 505, 90, 495, 75, 465, 75); 

  let bx = boatMoveX + 90;
  let by = boatWaveY + diagonalY + 210;

  rectMode(CORNER);
  fill(255, 255, 255, boatAlpha); 
  triangle(
    bx + (100 - 90) * boatScale, by + (240 - 210) * boatScale,
    bx + (100 - 90) * boatScale, by + (190 - 210) * boatScale,
    bx + (140 - 90) * boatScale, by + (240 - 210) * boatScale
  );
  rect(bx + (100 - 90) * boatScale, by + (190 - 210) * boatScale, 2 * boatScale, 60 * boatScale);
  
  triangle(
    bx + (90 - 90) * boatScale, by + (240 - 210) * boatScale,
    bx + (90 - 90) * boatScale, by + (180 - 210) * boatScale,
    bx + (45 - 90) * boatScale, by + (240 - 210) * boatScale
  );

  rect(bx + (90 - 90) * boatScale, by + (180 - 210) * boatScale, 2 * boatScale, 70 * boatScale);

  fill(0, 0, 0, boatAlpha);
  rect(bx + (50 - 90) * boatScale, by + (250 - 210) * boatScale, 85 * boatScale, 10 * boatScale);

  noStroke();
  fill('#800000');
  triangle(150, 140 - doorOpenY, 300, 140 - doorOpenY, 150, 170 - doorOpenY);
  triangle(450, 140 - doorOpenY, 300, 140 - doorOpenY, 450, 170 - doorOpenY);
  
  fill('#990000');
  rect(150, 130 - doorOpenY, 300, 12); 
}