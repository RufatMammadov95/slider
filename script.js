const image = document.querySelectorAll(".images");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next")
let index = 0;

image[index].classList.add('active');

next.addEventListener('click', ()=>{
    image[index].classList.remove('active');
    index = (index + 1)% image.length;
    image[index].classList.add('active');
    
}
);
prev.addEventListener('click', ()=>{
    image[index].classList.remove('active');
    index = (index - 1 + image.length)% image.length;
    image[index].classList.add('active');

}
);