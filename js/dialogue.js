// i am not really sure if i am going to do this in JS
// my JS level is down the toilet so might just be in HtML and CSS

let text = ""


function typeWriter() {
 
    if(i < text.length) {
        document.getElementById("Dialogue").innerHTML += text.charAt(i); 
        i++;
        setTimeout(typeWriter, speed); 
    }
 

}