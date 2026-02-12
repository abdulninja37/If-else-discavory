
const txt = document.getElementById('txt'); 
const sub = document.getElementById('sub');
const result = document.getElementById('result');

sub.onclick = function() {
    
    age = txt.value;
    age = Number(age);
    if(age>=100){
        result.textContent = 'Too old sucker !!';
    }
    else if(age == 0){
        result.textContent = 'No new borns';
    }
    else if(age>=18){
        result.textContent = 'Good to go';
    }
    else if(age<0){
        result.textContent = 'No age below zero !!'
    }
    else if(age<18){
        result.textContent = 'Must be +18 !!';
    }
    else{
        result.textContent = 'Enter a valid NUMBER !!';
    }

}
