let box1 = document.querySelector('.box1');
let box2 = document.querySelector('.box2');
let box3 = document.querySelector('.box3');
let input = document.querySelector('.timeInput');
let btn = document.querySelector('button');

let interval;

function timer() {
    clearInterval(interval);

    let i = parseInt(input.value);

    interval = setInterval(() => {
        if (i <= 0) {
            clearInterval(interval);
        }

        let l = i;

        box3.innerText = l % 10;
        l = Math.floor(l / 10);

        box2.innerText = l % 10;
        l = Math.floor(l / 10);

        box1.innerText = l % 10;

        i--;
    }, 1000);
}

btn.addEventListener('click', timer);