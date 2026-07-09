const myScreen = document.getElementById("screen");
const buttons = document.querySelectorAll("button");
let isOn = false;
let clearScreen = false;
let isOpen = false;
buttons.forEach(function(button){
  button.addEventListener("click", function(){
if(button.id === "onOff"){
    isOn = !isOn;
    if(isOn){ 
        myScreen.style.boxShadow = "0 0 15px #42A5F5";
        myScreen.style.opacity="1";
        myScreen.value = 0;
        clearScreen = true; 
    } else {
        myScreen.style.boxShadow = "none";
        myScreen.style.opacity="0"; // ← هنا
        myScreen.value = "";
    } 
    return; 
}
if(button.id !== "onOff"){
    if(!isOn){ return;} 
        if(clearScreen){
            myScreen.value = "";   
            clearScreen = false;
        }
 if(button.classList.contains("del")){
    myScreen.value = myScreen.value.slice(0, -1);
} else if(button.classList.contains("c")){
  myScreen.value = "";
} else if(button.classList.contains("neg")){
    myScreen.value = Number(myScreen.value) * -1;
} else if(button.classList.contains("eqv")){
  try {
    myScreen.value = eval(myScreen.value);
} catch(error){ 
   myScreen.classList.add("shake");  
    setTimeout(function(){  
       myScreen.classList.remove("shake");      
    }, 300);                                                                                                                                                                                                    }
} else {
      myScreen.value += button.textContent;
      }
}
});
});
