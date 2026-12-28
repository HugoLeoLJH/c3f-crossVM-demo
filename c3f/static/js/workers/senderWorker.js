var onScreenCan;
var offscreenCan;
var gl;
var raw_sequence;
var myWorker;
var vertShader;
var fragShader;
var shaderProgram;
var cur_vertex_code;
var numOfVertices;


var fragment_code = `
    precision mediump float;

    void main(void)
    {
        gl_FragColor = vec4(1,0,0,1);
    }
    `;

var vertex_code = `
uniform int cur_stalled_vertex;

float stall_function(){
    float res = 0.01;
  
    for(int j=1; j < $payload$; j++)
    {
        res = sin(res);
    }
   
    return res;
}

void main(void) {
    gl_Position = vec4(stall_function(),0, 1,1);
    gl_PointSize = 1.0;
}
`;

var cur_fragment_code = `
    precision mediump float;

    void main(void)
    {
        gl_FragColor = vec4(1,0,0,1);
    }
    `;

var cur_vertex_code = `
uniform int cur_stalled_vertex;

float stall_function(){
    float res = 0.01;
  
    for(int j=1; j < $payload$; j++)
    {
        res = sin(res);
    }
   
    return res;
}

void main(void) {
    gl_Position = vec4(stall_function(),0, 1,1);
    gl_PointSize = 1.0;
}
`;


// 生成一个包含10位的随机二进制字符串
function randomBitSequence(length) {
  let binaryString = '';

  for (let i = 0; i < length; i++) {
    binaryString +=  Math.floor(Math.random() * 2);
    
  }

  return binaryString;
}


function initGL(){
  numOfVertices=1;

}



function deleteGL()
{
  gl.deleteShader(vertShader);
  gl.deleteShader(fragShader);
  gl.deleteProgram(shaderProgram);
}


function payloadDrawing(payload)
{
  
  gl.uniform1i(stallVertexIdLocation, 0);
  gl.drawArrays(gl.POINTS, 0, numOfVertices);
  //gl.finish();
  //const promise = new Promise(r => resolve = r)
  offscreenCan.convertToBlob(resolve, 'image/png', 1);
}


function init()
{
  initGL();
}

function sendProbe()
{
  probeDrawing();
}

function sendPrepare(payload)
{
  // Vertex shader
  vertShader = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(vertShader, cur_vertex_code);
  gl.compileShader(vertShader);
  var compiled = gl.getShaderParameter(vertShader, gl.COMPILE_STATUS);
  if (!compiled) {
    //console.error(gl.getShaderInfoLog(vertShader));
  }

  // Fragment shader
  fragShader = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(fragShader, fragment_code);
  gl.compileShader(fragShader);
  compiled = gl.getShaderParameter(fragShader, gl.COMPILE_STATUS);
  if (!compiled) {
      //console.error(gl.getShaderInfoLog(fragShader));
  }

  shaderProgram = gl.createProgram();
  gl.attachShader(shaderProgram, vertShader);
  gl.attachShader(shaderProgram, fragShader);
  gl.linkProgram(shaderProgram);
  gl.useProgram(shaderProgram);

  stallVertexIdLocation = gl.getUniformLocation(shaderProgram, "cur_stalled_vertex");

}


function getDelay(payload)
{
  
  cur_vertex_code = vertex_code.replace("$payload$", payload);
  sendPrepare(payload);
  //payloadDrawing(payload);

  gl.uniform1i(stallVertexIdLocation, 0);
  gl.drawArrays(gl.POINTS, 0, numOfVertices);
  const promise = new Promise(r => resolve = r)

  let startTime=Date.now();
  offscreenCan.convertToBlob(resolve, 'image/png', 1);
  let endTime=Date.now();
  delay=endTime-startTime;
  deleteGL();
  return delay;
}




function handleMessage(msg)
{

}

function receiveBegin()
{
  initGL();
}
var arr=[];
function go_receive()
{

  let delay;

  
  for(let i=1;i<51;i++)
  {
    let payload=i*1000000;
    delay=getDelay(payload);
    //console.log("delay= ",delay);
    arr.push(delay);

  }
  //console.log("Sender");

  for(let i=0;i<arr.length;i++)
  {
    console.log("num= ",i," delay= ",arr[i]);
  }
}



onmessage=(e)=>{
  if(typeof(e.data)=='string')
  {

  }else
  {
    offscreenCan=e.data.canvas;
    gl=offscreenCan.getContext("webgl");
    receiveBegin()
    go_receive()
  }
}



