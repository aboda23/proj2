const humburgerMenu = document.querySelector(".humburger"); 
const xMark = document.querySelector('.x-mark')
const listItems = document.querySelector('#navbar nav ul');
const bars = document.querySelector('.bar');
humburgerMenu.addEventListener('click', function () {
    xMark.classList.toggle('active');
    bars.classList.toggle('active');
    listItems.classList.toggle('active');

})
