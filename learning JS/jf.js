let myPoint = 3
let point = document.getElementById('rslt')
function add3point(){
    myPoint = myPoint + 3
    point.innerText = myPoint
    console.log(myPoint)
}
function removeal(){
    myPoint = myPoint - 1
    point.innerText = myPoint
    console.log(myPoint)
}


const result = document.getElementById('result')
function subtract(){
    const n1 = Number(document.getElementById('num1').value)
    const n2 = Number(document.getElementById('num2').value)
    result.innerText = n1-n2
    console.log(result)
}

function add(){
    const n1 = Number(document.getElementById('num1').value)
    const n2 = Number(document.getElementById('num2').value)
    let sum = n1 + n2
    result.innerText = sum
    console.log(result)
}

function divide(){
    const n1 = Number(document.getElementById('num1').value)
    const n2 = Number(document.getElementById('num2').value)
    result.innerText = n1/n2
    console.log(result)
}

function multiply(){
    const n1 = Number(document.getElementById('num1').value)
    const n2 = Number(document.getElementById('num2').value)
    result.innerText = n1*n2
    console.log(result)
}