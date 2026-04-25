const letters= "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const symbols = "!@#$%^&*()_+";
const numbers = "0123456789";

let firstPasswordEl = document.getElementById("first-password-el");
let secondPasswordEl = document.getElementById("second-password-el");
let passwordGenerateEl = document.getElementById("passwordGenerate-el");
let rangeNumberEl = document.getElementById("range-number-el");
let lengthBarEl = document.getElementById("length-bar");
var rangeValue  ;



lengthBarEl.oninput = function(){
    
    rangeNumberEl.textContent = this.value;
    rangeValue = this.value ;

    passwordGenerateEl.addEventListener("click",function(){ 
    let randomPassword1 = "";
    let randomPassword2 = "";
    let characters = letters;

    if (document.getElementById("number-checkbox").checked) characters += numbers;
    if (document.getElementById("symbol-checkbox").checked) characters+= symbols;
    
     for( let i =0; i <= rangeValue; i++){
        console.log(rangeValue)
        let firstRandomIndex = Math.floor(Math.random() * characters.length);
        let secondRandomIndex = Math.floor(Math.random() * characters.length);
        randomPassword1 += characters[firstRandomIndex];
        randomPassword2+= characters[secondRandomIndex];
    
     }   
     // console.log(randomPassword1.length);
     // console.log(randomPassword2.length);  
     firstPasswordEl.value = randomPassword1;
     secondPasswordEl.value = randomPassword2;
     
    })
    

}



// passwordGenerateEl.addEventListener("click",function(){ 
//     let randomPassword1 = "";
//     let randomPassword2 = "";
//      for( let i =0; i < 15; i++){
//         let firstRandomIndex = Math.floor(Math.random() * characters.length)
//         let secondRandomIndex = Math.floor(Math.random() * characters.length)
//         randomPassword1 += characters[firstRandomIndex];
//         randomPassword2+= characters[secondRandomIndex];
        
//         if (randomPassword1.length === 15 && randomPassword2.length ===15){
//             firstPasswordEl.textContent = randomPassword1;
//             secondPasswordEl.textContent = randomPassword2;
            
//         }
         
//      }   
//     // console.log(randomPassword1.length);
//     // console.log(randomPassword2.length);  
    
     
// })

 