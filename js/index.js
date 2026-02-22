let buttonLessoner = document.querySelector(".header__buttons-lessoner");
let buttonTasks = document.querySelector(".header__buttons-tasks");
let mTwo = document.querySelector(".main--Two");
let mOne = document.querySelector(".main--One");

buttonLessoner.addEventListener("click", (event) => {
    mTwo.style.display = "flex";  // или "flex", "grid" - как вам нужно
    mOne.style.display = "none";
});

buttonTasks.addEventListener("click", (event) => {
    mTwo.style.display = "none";  // или "flex", "grid" - как вам нужно
    mOne.style.display = "flex";
});

//Добавление задания
let inputOne = document.querySelector(".main__Form-text")
let inputTwo = document.querySelector(".main__Form-description")
let form = document.querySelector(".main__Form")
let list = document.querySelector(".drink")
form.addEventListener("submit" , (event) =>{
    event.preventDefault();
    let div = document.createElement("div")
    div.classList.add("di")
    div.innerHTML =`
        <h3>${inputOne.value}</h3>
        <span class ="main__text">${inputTwo.value}</span>
    `
    list.appendChild(div)
})

let inputTree = document.querySelector(".main__Form-name")
let inputThor = document.querySelector(".main__Form-fers-name")
let inputFive = document.querySelector(".main__Form-number")
let forms = document.querySelector(".main__Form-lessoner")
let lists = document.querySelector(".drinks")
forms.addEventListener("submit" , (event) =>{
    event.preventDefault();
    let div = document.createElement("div")
    div.classList.add("di")
    div.innerHTML =`
        <h2>${inputTree.value}</h2>
        <h3 class ="main__text">${inputThor.value}</h3>
        <h3 class ="main__text">${inputFive.value}</h3>


    `
    lists.appendChild(div)
})







// Ждем загрузки страницы
document.addEventListener('DOMContentLoaded', function() {

    // Настраиваем canvas
    const canvas = document.querySelector('.canvas');
    const ctx = canvas.getContext('2d');
    // Размер на весь экран
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Создаем частицы пепла
    const particles = [];
    const count = 40; // количество частиц
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 6 + 2,
            speed: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.6 + 0.2
        });
    }
    // Функция анимации
    function fall() {
        // Очищаем canvas (делаем прозрачным)
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Рисуем каждую частицу
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            // Движение вниз
            p.y += p.speed;
            // Если упала вниз - возвращаем наверх
            if (p.y > canvas.height) {
                p.y = -10;
                p.x = Math.random() * canvas.width;
            }
            // Рисуем частицу (серый кружок - пепел)
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(120, 120, 120, ${p.opacity})`;
            ctx.fill();
        }
        // Запускаем следующий кадр
        requestAnimationFrame(fall);
    }
    // Запускаем анимацию
    fall();
    // Обновляем размер при изменении окна
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
});