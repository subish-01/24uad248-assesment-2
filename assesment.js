//count odd and even numbers in an array
let numbers = [1,2,3,4,5,6];

let evenCount = 0;
let oddCount = 0;

for (let i = 0; i < numbers.length; i++) 
{
    if (numbers[i] % 2 === 0) 
    {
        evenCount = evenCount+1;
    }
    else 
    {
        oddCount = oddCount+1;
    }
}

console.log("No of even elements: " + evenCount);
console.log("No of odd elements: " + oddCount);


//adding all the elements in array
let array = [2,3,5,6];

let sum = 0;

for (let i = 0; i < array.length; i++) {
     sum = sum + array[i];
}
console.log("Sum of all elements: " + sum);


//capitalize first letter of words in sentence
function capitalizeWords(sentence) 
{
    return sentence
        .split(" ")                              
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())  
        .join(" ");                          
}
let sentence = "hello world this is javascript";
let result = capitalizeWords(sentence);

console.log("Capital letters of first word in sentence: " + result);


