let secretNum = Math.floor(Math.random() * 20) + 1
// let secretNum = 10
let score = 20
const again = document.getElementById('again')
const body = document.getElementById('container')
const span = document.getElementById('span')
const scoreV = document.getElementById('score')
const high = document.getElementById('high')
let hightScore = 0
const number = document.getElementById('numbre')
const erreur = document.getElementById('erreur')
const message = document.getElementById('message')
const check = document.getElementById('check')
check.addEventListener('click',()=> {
    console.log(`number saisi ${number.value}`);
    if(number.value == ''){
        erreur.innerHTML = 'try again'
        
       body.style.backgroundColor  = 'red'
    }else if(number.value == secretNum ){
            span.innerHTML = secretNum


        message.innerHTML = 'corret number'
        body.style.backgroundColor = '#60b347'
        if(hightScore < score){
            hightScore  = score
            high.innerHTML = `Highscore: ${score}`
            
        } 

        
    }else if(number.value >  secretNum ){
        message.innerHTML = 'Too high'
        score--
          scoreV.innerHTML = `Score: ${score}`
        
    }else if(number.value < secretNum){
        message.innerHTML = 'Too low'
        score--
          scoreV.innerHTML = `Score: ${score}`
          
    }
    number.value=''
    
    
})
again.addEventListener('click',()=> {
    secretNum = Math.floor(Math.random() * 20) + 1
    // secretNum = 7
    score = 20
    body.style.backgroundColor = 'black'
    number.value=''
    
})
console.log(body);