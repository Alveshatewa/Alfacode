
const text = "Bem Vindo à Alfacode";
const typeElement = document.getElementById("welcome-text");

let index = 0;

(function typeWriter(){
  if(index < text.length){
    typeElement.textContent += text.charAt(index);
    index ++;
    setTimeout(typeWriter, 80);

  } else{
    setTimeout(() => {
      index = 0;
      typeElement.textContent = "";
      typeWriter();
    }, 1000);

  }
})()