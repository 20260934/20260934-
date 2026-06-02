function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(220);
  
  fill('#330000');      
  stroke('#330000');
  ellipse(200,130,210,210);   //뒷머리
  ellipse(180,200,190,190);
  ellipse(220,200,190,190);
  ellipse(180,300,190,190);
  ellipse(220,300,190,190);
  
  fill('#FFF5E6');     
  stroke('#FFF5E6');
  quad(170,190,170,280,230,280,230,190);    //목
  
  ellipse(200,150,180,200);   //얼굴
  
  arc(115,150,40,50,radians(90),radians(-90));   //귀
  
  fill(255);
  stroke(255);
  ellipse(155,150,45,25);      //흰자
  ellipse(245,150,45,25);
  
  fill('#1A0E02');      //눈
  stroke('#1A0E02');
  ellipse(155,150,18,18);
  ellipse(245,150,18,18);
  
  fill('#330000');      
  stroke('#330000');
  arc(145,45,135,135,radians(0),radians(120));   //앞머리
  arc(255,45,135,135,radians(60),radians(180));
  
  noFill();   
  strokeWeight(7)
  arc(155,150,60,60,radians(-145),radians(-60));     //눈썹
  arc(245,150,60,60,radians(-125),radians(-40));
  
  stroke('#FFEAD2');     //코
  strokeWeight(1)
  line(200,145,195,170);
  arc(200,170,10,10,radians(90),radians(180));
  line(200,175,205,175);
  
  
  fill('#E8D3A5');       
  stroke('#E8D3A5');
  quad(150,280,150,400,250,400,250,280);     //옷
  arc(150,400,240,240,radians(-180),radians(-90));
  arc(250,400,240,240,radians(-90),radians(0));
  
  fill('#E3F9FF')
  stroke('#D6F5FF');
  triangle(150,240,205,280,160,300);    //목도리
  triangle(235,250,240,290,195,280);
  quad(160,275,150,400,195,410,205,280);
  quad(190,275,185,390,230,395,235,275);
  quad(150,270,150,315,245,325,245,280);
  
  fill('#330000');      
  stroke('#330000');
  ellipse(270,300,70,120);    //긴머리
  ellipse(290,330,60,110);
  ellipse(275,360,50,100);
  
  fill('#F59494');      //입술
  stroke('#B63F6768');
  beginShape(); 
  vertex(170,202); 
  bezierVertex(180,200,190,185,200,196); 
  bezierVertex(210,185,220,200,230,201); 
  endShape(CLOSE);
  fill('#F59494');
  arc(200,201,62,36,0,PI);
  strokeWeight(1.5);
  noFill();
  arc(200,201,62,10,0,PI);
  
}