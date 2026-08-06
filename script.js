const c=document.getElementById('game'),x=c.getContext('2d');
let game='bounce',ballY=200,v=0,obs=700,score=0;
function loadGame(g){game=g;reset();}
function reset(){ballY=200;v=0;obs=700;score=0;}
document.addEventListener('keydown',e=>{if(e.code==='Space'){if(game==='bounce')v=-8;else if(game==='jump')v=-10;else obs-=25;}});
function loop(){
x.clearRect(0,0,700,400);
if(game==='bounce'){
v+=0.4;ballY+=v;if(ballY>380){ballY=380;v=-9;}
x.beginPath();x.arc(100,ballY,20,0,7);x.fillStyle='cyan';x.fill();
x.fillText('Keep bouncing!',280,30);
}
if(game==='jump'){
v+=0.5;ballY+=v;if(ballY>360){ballY=360;v=0;}
obs-=4;if(obs<-20){obs=700;score++;}
x.fillRect(obs,340,20,40);
x.beginPath();x.arc(100,ballY,20,0,7);x.fillStyle='lime';x.fill();
if(obs<120&&obs>80&&ballY>330){score=0;obs=700;}
x.fillText('Score:'+score,10,20);
}
if(game==='dodge'){
obs-=3;if(obs<-20){obs=700;score++;}
x.fillRect(obs,0,20,400);
x.beginPath();x.arc(100,200,20,0,7);x.fillStyle='orange';x.fill();
if(obs<120&&obs>80){score=0;obs=700;}
x.fillText('Press SPACE to push wall back  Score:'+score,10,20);
}
requestAnimationFrame(loop);}
reset();loop();