const MAX_CHAR = 14

let value1 = ""
let value2 = ""
let operator = ""
let result = ""

const textField = document.body.querySelector(".text-box")

const clear = document.body.querySelector(".clear")
clear.addEventListener('click',function(e){
    value1 = ""
    value2 = ""
    operator = ""
    textField.textContent = ""
}) 

const numberButtons = document.body.querySelectorAll(".number")
numberButtons.forEach(function(button){
    button.addEventListener('click',function(e){
        
        if (value1.length != MAX_CHAR && operator === ""){
            value1 += e.target.textContent
            textField.textContent = value1
        }else if (value2.length!= MAX_CHAR && operator !== ""){
            value2 += e.target.textContent
            textField.textContent = value2
        }

    })
})

const operatorButtons = document.body.querySelectorAll(".operator")
operatorButtons.forEach(function(button){
    button.addEventListener('click', function(e){

        if (operator === "" && value1 !== ""){
            switch (e.target.textContent){
                case "+":
                    operator = e.target.textContent
                    break;
                case "-":
                    operator = "-"
                    break;
                case "/":
                    operator = "/"
                    break;
                case "*":
                    operator = "*"
                    break
            }

            textField.textContent = ""
        }
        else if(operator !== "" && value1 !== "" && e.target.textContent !== "="){
            operator = e.target.textContent   
        }

        if (operator !== "" && e.target.textContent === "="){
            operate()
        }

    })

})

function operate(){
    let a = Number(value1)
    let b
        if (value2 === ""){
            b = a
        }else{
            b = Number(value2)
        }

        switch(operator){
            case "+":
                result = add(a, b)
                break;
            case "-":
                result = sub(a, b)
                break;
            case "/":
                result = div(a, b)
                break;
            case "*":
                result = mult(a ,b)
                break;
            default:
                console.log("whoops")
            }

    textField.textContent = result
    value1 = result
    value2 = ""
}

function add(a,b){
    return a + b
}
function sub(a,b){
    return a-b
}
function div(a,b){
    if(!b){
        return "ERROR"
    }
    return a/b
}
function mult(a,b){
    return a*b
}