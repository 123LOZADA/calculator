let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button')

let kits = " ";
let bits = Array.from(buttons);
bits.forEach(button => {
    button.addEventListener('click', (e) => {
        if(e.target.innerHTML == '=') {
            kits = eval(kits);
            input.value = kits;
        }
        else if(e.target.innerHTML == 'AC') {
            kits = " ";
            input.value = kits;
        }
        else if(e.target.innerHTML == 'DEL') {
            kits = kits.substring(0, kits.length-1);
            input.value = kits;
        }
        else{
            kits += e.target.innerHTML;
            input.value = kits;
        }
    })
})

function changeBgColor(color) {
        document.getElementById("Calculator").style.backgroundColor = "pink";
    }
