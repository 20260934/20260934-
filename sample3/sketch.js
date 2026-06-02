let bValue = 255;
let rValue = 227;
let gValue = 249;
let time = 0;
let eye = 25;
function setup() {
  createCanvas(600, 400);
}

function keyPressed() {  
  if (key === 'b' || key === 'B') {
    bValue = random(255);
    
  } else if (key === 'r' || key === 'R') {
    rValue = random(255);
    
  } else if (key === 'g' || key === 'G') {
    gValue = random(255);
    
  } else if (key === ' ') {
    bValue = 255;
    rValue = 227;
    gValue = 249;
    
  }
  
  if (key === 's') {
    saveGif('과제3 움직이는 캐릭터 그리', 5);
  }
}

function draw() {
  background(220);
  
  fill('#330000');      
  stroke('#330000');
  ellipse(200,130,210,210);   //뒷머리
  ellipse(180,200,190,190);
  ellipse(220,200,190,190);
  ellipse(180,300,190,190);
  ellipse(220,300,190,190);
  
  fill('#FFF5E6');     
  stroke('#FFF5E6');
  quad(170,190,170,280,230,280,230,190);    //목
  
  ellipse(200,150,180,200);   //얼굴
  
  arc(115,150,40,50,radians(90),radians(-90));   //귀
  
  time = time + 1; 
  if (time > 105) {
    time = 0; 
  }

  if (time > 95) { 
    eye = 2; 
  } else {
    eye = 25; 
  }
  
  fill(255);
  stroke(255);
  ellipse(155,150,45,eye);      //흰자
  ellipse(245,150,45,eye);
  
  if (eye > 5) {
    fill('#1A0E02');      
    stroke(255,255,255);
    let middleX = width / 2;  
    let middleY = height / 2;
    
    if (mouseX < middleX) {
      if(mouseY < middleY) {
        ellipse(145,145,18,18); ellipse(235,145,18,18);
        
      } else {
        ellipse(145,155,18,18); ellipse(235,155,18,18);
      }
      
    } else {
      if(mouseY < middleY) {
        ellipse(165,145,18,18); ellipse(255,145,18,18);
        
      } else {
        ellipse(165,155,18,18); ellipse(255,155,18,18);
      }
    }
  }
  
  fill('#330000');      
  stroke('#330000');
  arc(145,45,135,135,radians(0),radians(120));   //앞머리
  arc(255,45,135,135,radians(60),radians(180));
  
  noFill();   
  strokeWeight(7)
  arc(155,150,60,60,radians(-145),radians(-60));     //눈썹
  arc(245,150,60,60,radians(-125),radians(-40));
  
  stroke('#FFEAD2');     //코
  strokeWeight(1)
  line(200,145,195,170);
  arc(200,170,10,10,radians(90),radians(180));
  line(200,175,205,175);
  
  
  fill('#E8D3A5');       
  stroke('#E8D3A5');
  quad(150,280,150,400,250,400,250,280);     //옷
  arc(150,400,240,240,radians(-180),radians(-90));
  arc(250,400,240,240,radians(-90),radians(0));
  
  fill(rValue,gValue,bValue);     //목도리
  stroke(0);
  triangle(150,240,205,280,160,300);    
  triangle(235,250,240,290,195,280);
  quad(160,275,150,400,195,410,205,280);
  quad(190,285,185,390,230,395,235,285);
  quad(150,270,150,315,245,325,245,280);
  
  fill('#330000');      
  stroke('#330000');
  ellipse(270,300,70,120);    //긴머리
  ellipse(290,330,60,110);
  ellipse(275,360,50,100);
  
  fill('#F59494');      //입술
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
