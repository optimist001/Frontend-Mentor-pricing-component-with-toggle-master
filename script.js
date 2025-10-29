const btn = document.querySelector('.toggle-btn span');
const toggleBtn = document.querySelector('.toggle-btn span::after');
const cards = document.querySelectorAll('.card-component');

let index = 0;
console.log(index)
btn.addEventListener('click', () =>{
    btn.classList.toggle('active');
    changePlan();
})

function changePlan(){
    cards.forEach((card) =>{
        card.classList.toggle('active');
    })
}