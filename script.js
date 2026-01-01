
let number = 0;
let outputnumber = document.getElementById('number')
let interval;
let start = document.getElementById('startn');
let stop = document.getElementById('stopn');
let reset = document.getElementById('resetn');

function counter(){
    number ++;
    if (number<=9){
        outputnumber.innerHTML = "0" + number;

    }
    if (number>9){
        outputnumber.innerHTML = number;
    }
    if (number === 20 ){
        clearInterval(interval)
    }
    if (number % 2 === 0 ){
         outputnumber.style.color = '#a10d19ff'
    }
    else {
        outputnumber.style.color = 'black'
    }

}

start.addEventListener('click', function(){
    interval = setInterval(counter , 1000)
})


stop.addEventListener('click', function(){
    clearInterval(interval);
    
})

reset.addEventListener('click', function(){
    clearInterval(interval);
    number = 0;
    outputnumber.innerHTML = "00";
})