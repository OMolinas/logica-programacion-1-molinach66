const prompt = require("prompt-sync")();

let num1 = prompt("Ingresa el primer número: ");
let num2 = prompt("Ingresa el segundo número: ");
let num3 = prompt("Ingresa el tercer número: ");
console.log(maxAMin(num1, num2, num3));
console.log(minAMax(num1, num2, num3));
dupeNumbers(num1, num2, num3);

function minAMax(num1, num2, num3){
    let array = [num1, num2, num3];
    array.sort((a, b) => a - b);
    
    return array[0] + "," + array[1] + "," + array[2];
}

function maxAMin(num1, num2, num3){
    let array = [num1, num2, num3];
    array.sort((a, b) => b - a);
    return array[0] + "," + array[1] + "," + array[2];
}

function dupeNumbers(num1, num2, num3){
    if(num1 == num2 || num1 == num3 || num2 == num3){
        console.log("Hay números que son iguales.");
    }
}

//Me parece que con esta manera es más fácil hacerlo. Sin embargo también se podía
//Hacer una comparación manual utilizando varios ifs y ordenandolos así.
//Si el output está mal y necesita imprimir de uno en uno, se puede al final
//hacer algo como "return array[0] + " - " + array[1] + " - " + array[2];
//O ya como lo pida. Creo el ejercicio lo pedía con num,num,num.
//Update: lo haré como pide el ejercicio la Salida. Anteriormente sólo hacía
//return array pero ahora lo acomodé como puse arriba.
