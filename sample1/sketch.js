function setup() {
  createCanvas(600, 400);
}

function draw() {
  background('#FFDA6F');
  
  fill('#80C0FF');
  stroke('#80C0FF');
  rect(0,0,600,150);
  
  noStroke();
  fill(100,200,50);
  arc(280,170,200,150,radians(-180),radians(0));
  fill('#339933');
  arc(370,170,250,200,radians(-180),radians(0));
  fill('#339933');
  arc(500,170,300,280,radians(-180),radians(0));
  
  fill('#3399FF');
  triangle(0,150,0,350,700,150);
  stroke(255);
  strokeWeight(30);
  arc(10,250,400,200,radians(13),radians(150));
  arc(340,190,555,240,radians(-3),radians(145));
  fill(250)
  strokeWeight(2);
  line(10,245,20,240)
  line(20,240,30,245)
  line(50,300,60,295)
  line(60,295,70,300)
  line(200,255,210,250)
  line(210,250,220,255)
  line(270,220,280,215)
  line(280,215,290,220)
  line(350,245,360,240)
  line(360,240,370,245)
  line(150,200,160,195)
  line(160,195,170,200)
  line(450,220,460,215)
  line(460,215,470,220)
  
  fill(250,200,0);
  noStroke()
  circle(50,50,70);
  stroke(250,200,0);
  strokeWeight(10);
  point(10,30);
  point(13,80);
  point(60,95);
  point(95,60);
  point(85,20);
  point(45,5);
  
  fill(255);
  noStroke()
  ellipse(200,70,120,30);
  arc(230,80,90,30,radians(-40),radians(175));
  ellipse(370,60,110,30);
  arc(410,50,105,35,radians(-180),radians(100));
  
  rectMode(CORNER);
  triangle(100,240,100,190,140,240);
  rect(100,190,2,60);
  triangle(90,240,90,180,45,240);
  rect(90,180,2,70);
  fill(0);
  rect(50,250,85,10);
  
  fill('#800000');
  triangle(150,140,300,140,150,170);
  triangle(450,140,300,140,450,170);
  rectMode(CORNERS);
  rect(150,140,0,170);
  rect(450,140,600,170);
  fill('#C00000');
  rect(150,135,0,140);
  rect(450,135,600,140);
  rectMode(CORNER);
  square(90,110,60);
  square(450,110,60);
  fill('#990000');
  rectMode(CORNERS);
  rect(150,130,450,142);
  fill(255);
  rect(100,85,140,110);
  rect(460,85,500,110);
  fill('#000080');
  quad(95,90,145,90,135,75,105,75);
  quad(455,90,505,90,495,75,465,75);
}