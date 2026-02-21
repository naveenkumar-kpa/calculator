let input = document.querySelector(".display")
console.log(input)

function addval(getval){
    input.value +=getval
}
function clearval(){
    input.value=""
}
function delvalue(){
    input.value=input.value.slice(0,input.value.length-1) //start to end value, give only these selected value
}
function evualval(){
    input.value = eval(input.value)
}