const saveBtn = document.getElementById('save');
const textInput = document.getElementById('text');
const fileInput = document.getElementById('file');
const modeBtn = document.getElementById("mode-btn");
const destroyBtn = document.getElementById("destroy-btn");
const eraserBtn = document.getElementById('eraser-btn');
const colorOptions = Array.from(document.getElementsByClassName('color-option'));
const color =document.getElementById('color');
const lineWidth = document.getElementById('line-width');
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = 800;
canvas.height = 800;
ctx.lineWidth = lineWidth.value;
ctx.lineCap = 'round';
let isPainting = false;
let isFilling = false;

const colors = [
  '#55efc4',
  '#81ecec',
  '#74b9ff',
  '#a29bfe',
  '#dfe6e9',
  '#00b894',
  '#0984e3',
  '#e84393',
  '#e17055',
  '#fdcb6e',
  '#636e72',
  '#ffeaa7',
];
function onMove (e) {
  if (isPainting) {
    ctx.lineTo(e.offsetX,e.offsetY);
    ctx.stroke();
    return;
  }
  ctx.moveTo(e.offsetX, e.offsetY);
  
}
function startPainting () {
  isPainting = true;
}
function cancelPainting () {
  isPainting = false;
  ctx.beginPath();
}
function onLineWidthChange (e) {
  ctx.lineWidth = e.target.value;
}
function onColorChange (e) { 
  ctx.strokeStyle = e.target.value;
  ctx.fillStyle = e.target.value;
}
function onColorClick (e) { 
  ctx.strokeStyle = e.target.dataset.color;
  ctx.fillStyle = e.target.dataset.color;
  color.value = e.target.dataset.color; 
}
function onModeClick () {
  if(isFilling){
    isFilling = false
    modeBtn.innerText = 'Fill'
  } else {
    isFilling = true
    modeBtn.innerText = 'Draw'
  }
}
function onCanvasClick () {
  if(isFilling) {
    ctx.fillRect(0,0, 800,800);
  }
}
function onDestroyClick () {
  ctx.fillStyle = 'white';
  ctx.fillRect(0,0, 800,800);
}
function onEraserClick () {
  ctx.strokeStyle = 'white';
  isFilling = false;
  modeBtn.innerText = 'Fill';
}
function onFileChange (e) {
  const file = e.target.files[0]; 
  const url = URL.createObjectURL(file); 
  const image = new Image(); 
  image.src = url; 
  image.onload = function () { 
    ctx.drawImage(image, 0, 0 ,800 , 800); 
  }
}
function onDubleClick (e) {
  ctx.save();
  if (text !=="") {
    const text = textInput.value;
    ctx.lineWidth = 1;
    ctx.font = '48px serif';
    ctx.strokeText(text, e.offsetX, e.offsetY);
    ctx.restore();
  }
}
function onSaveClick () {
  const url = canvas.toDataURL();
  const a = document.createElement('a'); 
  a.href = url; 
  a.download = 'myDrawing.png' 
  a.click();
}

canvas.addEventListener('dblclick', onDubleClick);
canvas.addEventListener('mousemove', onMove);
canvas.addEventListener('mousedown', startPainting);
canvas.addEventListener('mouseup',cancelPainting);
canvas.addEventListener('click', onCanvasClick);
canvas.addEventListener('mouseleave',cancelPainting);
lineWidth.addEventListener('change', onLineWidthChange);
color.addEventListener('change', onColorChange);

colorOptions.forEach(color => color.addEventListener('click',onColorClick));

modeBtn.addEventListener('click', onModeClick);
destroyBtn.addEventListener('click', onDestroyClick);
eraserBtn.addEventListener('click', onEraserClick);
fileInput.addEventListener('change', onFileChange); 
saveBtn.addEventListener('click', onSaveClick);

