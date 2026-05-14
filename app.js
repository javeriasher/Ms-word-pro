let size = document.getElementById('size');
let para = document.getElementById('para');
let bold = document.getElementById('bold');
let underline = document.getElementById('underline');
let italic = document.getElementById('italic');
let clear = document.getElementById('clear');
let color = document.getElementById('color');
let font = document.getElementById('font');
let bg = document.getElementById('bg');
let left = document.getElementById('left');
let right = document.getElementById('right');
let center = document.getElementById('center');
let justify = document.getElementById('justify');
left.addEventListener('click' , ()=>{
  para.style.textAlign = 'left';
})

right.addEventListener('click' , ()=>{
  para.style.textAlign = 'right';
})

center.addEventListener('click' , ()=>{
  para.style.textAlign = 'center';
})

justify.addEventListener('click' , ()=>{
  para.style.textAlign = 'justify';
})

size.addEventListener('click' , ()=>{
  para.style.fontSize = size.value + "px";
})
// plus.addEventListener('click' , ()=>{
//     size += 0.1; // size = size + 0.1;
//   para.style.fontSize = size + 'em';
// });

// minus.addEventListener('click' , ()=>{
// size -= 0.1;
// if(size < 0.1) size = 0.1;
//  para.style.fontSize = size + "em";
// })

bold.addEventListener('click' , ()=>{
  para.style.fontWeight = 'bold';
});

underline.addEventListener('click' , ()=>{
  para.style.textDecoration = 'underline';
});

italic.addEventListener('click' , ()=>{
  para.style.fontStyle = 'italic';
});

clear.addEventListener('click', ()=>{
    para.style = 'none';
})

color.addEventListener('input' , ()=>{
    para.style.color = color.value; 
})

font.addEventListener('click' , ()=>{
  para.style.fontFamily = font.value;
})

bg.addEventListener('input' , ()=>{
    para.style.backgroundColor = bg.value; 
})