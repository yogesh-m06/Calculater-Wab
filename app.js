let input = document.querySelector("input")
function advalue(elementvel){
    input.value += elementvel

}

function clearVal(){

    input.value = ""
}
function deleteVAl(){

    input.value = input.value.slice(0,input.value.length-1)
     
}
function eqvqlVal(){

    input.value = eval(input.value)
}