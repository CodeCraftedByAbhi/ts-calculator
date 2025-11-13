//calculator.ts

//Step 1: Define the types of inputs our calculator will take 
//Type annotation means explicitly telling TS what data type a variable has.
function add(a: number, b:number): number {
    return a+b;
}

function sub(a: number, b: number): number {
    return a-b;
}

function multiply(a: number, b: number): number {
    return a*b;
}

function divide(a: number, b: number): number{
    if (b== 0){
        throw new Error("Cannot divide by zero");
    }

    return a/b;
}

//Step 2: Function that handles all operations 
function calculator(a: number, b: number, operator: string): number{
    switch(operator){
        case "+":
            return add(a,b);
        case "-":
            return sub(a,b);
        case "*":
            return multiply(a,b);
        case "/":
            return divide(a,b);
        default:
            throw new Error("Invalid Operator");
    }
}

//Step 3: Calling the function
const num1 = 10;
const num2 = 5;

console.log("Addition", calculator(num1, num2, "+"));
console.log("Subtraction", calculator(num1, num2, "-"));
console.log("Multiplication", calculator(num1, num2, "*"));
console.log("Division", calculator(num1, num2, "/"));