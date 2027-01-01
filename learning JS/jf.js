let myPoint = 3
let point = document.getElementById('rslt')
function add3point() {
    myPoint = myPoint + 3
    point.innerText = myPoint
    console.log(myPoint)
}
function removeal() {
    myPoint = myPoint - 1
    point.innerText = myPoint
    console.log(myPoint)
}


const result = document.getElementById('result')
function subtract() {
    const n1 = Number(document.getElementById('num1').value)
    const n2 = Number(document.getElementById('num2').value)
    result.innerText = n1 - n2
    console.log(result)
}

function add() {
    const n1 = Number(document.getElementById('num1').value)
    const n2 = Number(document.getElementById('num2').value)
    let sum = n1 + n2
    result.innerText = sum
    console.log(result)
}

function divide() {
    const n1 = Number(document.getElementById('num1').value)
    const n2 = Number(document.getElementById('num2').value)
    result.innerText = n1 / n2
    console.log(result)
}

function multiply() {
    const n1 = Number(document.getElementById('num1').value)
    const n2 = Number(document.getElementById('num2').value)
    result.innerText = n1 * n2
    console.log(result)
}


let FirstCard = getrandomnum()
let SecondCard = getrandomnum()

let title = document.getElementById("title");
let message = document.getElementById("message");
let cards = document.getElementById("cards");
let sumel = document.getElementById("sum");
let startBtn = document.getElementById("start-btn");
let newCardBtn = document.getElementById("new-card-btn");

let card = [FirstCard,SecondCard]
let sum = FirstCard + SecondCard

function getrandomnum(){
    let rn = Math.floor( Math.random()*13)+1
    if(rn >10){
        return 10
    }else if(rn === 1){
        return 11
    }else{
        return rn
    }
}

function start(){
    tf()
}
function tf() {
    cards.innerText = "Cards: "
    for (let i = 0; i < card.length; i++) {
        cards.innerText +=" " + card[i]
    }
    sumel.innerText = "Sum:"+sum
    if (sum < 21) {
        message.innerText = "Do you want to draw a new card"
    }else if(sum === 21){
        message.innerText = "You've got Blackjack!"
    }else{
        message.innerText = "You're out of the game!"
    }
}

function newCard() {
    let newCrd = getrandomnum()
    sum += newCrd
    card.push(newCrd)
    console.log(card)
    tf()
}
