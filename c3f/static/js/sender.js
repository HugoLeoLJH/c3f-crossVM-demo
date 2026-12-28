//http://127.0.0.1:5500/deploy/sender.html?id=LJH&browser=d6a5c9544eca9b5ce2266d1c34a93222
//稳定版本 send和receive具有应答能力

var offscreenCan;
var gl;
var Canvas;
var myWorker;
var current_URL;
var sessionID;
var ip_address = "47.96.158.250";
var port="8000";
var bar_width=0;
var progress = 0;
var abc={};
var serverWorker;
var flagBar=0;


window.onload = mainWithThreads;



function sendInit()
{
  Canvas=document.getElementById("Canvas");
  offscreenCan=Canvas.transferControlToOffscreen();
  myWorker=new Worker("./static/js/workers/senderWorker.js");
  myWorker.addEventListener('message',handleMessage);
  myWorker.postMessage({ canvas: offscreenCan}, [offscreenCan]);

}

function handleSubMessage(msg)
{
  
}





function mainWithThreads()
{

  sendInit();
  

}



function handleMessage(msg)
{
 
}
