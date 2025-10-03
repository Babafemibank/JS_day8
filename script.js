// // Practice 1
// function changeColor() {
//   const paragraph = document.getElementById("change");
//   let colors = document.getElementById("select_color").value;
//   paragraph.style.color = colors;
// }
// function changeBgColor() {
//   const paragraph = document.getElementById("change");
//   let colors = document.getElementById("select_bgcolor").value;
//   paragraph.style.backgroundColor = colors;
// }

// // Practice 2
// let textCount = document.getElementById("text_count");
// let displayTextCount = document.getElementById("displayLength");

// textCount.onkeyup = function () {
//   let text = textCount.value.length;
//   displayTextCount.innerHTML = `The total character is ${text}`;
//   if (text >= 200) {
//     displayTextCount.style.color = "red";
//   } else {
//     displayTextCount.style.color = "black";
//   }
// };


// // Practice 3
// document.getElementById("mainForm").addEventListener("submit", (event)=> {
//     event.preventDefault();
//   let name = document.getElementById("username").value;
//   let password = document.getElementById("password").value;
//   let message = document.getElementById("message")
//   if (name === "" || password === "") {
//     message.textContent = "Please fill both fields"
//     message.style.color = "red"
//   }else{
//     message.textContent = `Welcome ${name}`
//      message.style.color = "green"
   
//   }


// })


// Practice 1
let container = document.querySelector(".img_container")
let images = document.querySelectorAll("img")
let index = 0
let isPlaying = true
let slider;
function startSlider(){
slider = setInterval(() => {
  index++;
  if (index >= images.length) {
    index = 0;
  }
 container.style.transform = `translateX(-${index * 100}%)`;
}, 3000);
}
startSlider()

function pauseSlider(){
  clearInterval(slider)
  isPlaying = false
}
function resumeSlider(){
  if(!isPlaying){
    isPlaying = true
    startSlider()
  }
}
function resetSlider() {
  pauseSlider(); 
  index = 0;
  container.style.transform = `translateX(0%)`;
}


// Practice 2
 const message = "Welcome to JavaScript Timers!";
    const textElement = document.getElementById("text");
    let typingTimer;

    function startTyping() {
      clearTimeout(typingTimer);
      textElement.textContent = "";
      textElement.classList.remove("blinking");

      for (let i = 0; i <= message.length; i++) {
        typingTimer = setTimeout(() => {
          textElement.textContent = message.substring(0, i);
          if (i === message.length) {
            textElement.classList.add("blinking");
          }
        }, i * 100);
      }
    }
    startTyping();



    // Practice 3
    
    let autosaveTimer = setInterval(saveToLocal, 5000)
    
    function saveToLocal(){
      let textarea = document.getElementById("text_area").value
      localStorage.setItem("savedMessage", textarea)
      let now = new Date()
      let hrs = now.getHours()
    let mins = now.getMinutes()
  let secs = now .getSeconds()
hrs < 10 ? hrs = "0" + hrs: hrs
mins < 10 ? mins = "0" + mins: mins
secs < 10 ? secs = "0" + secs: secs
document.getElementById("time").textContent = `Autosaved at ${hrs}:${mins}:${secs}`
   }


       window.addEventListener("DOMContentLoaded", () => {
      const savedText = localStorage.getItem("savedMessage");
      if (savedText) {
        document.getElementById("text_area").value = savedText;
      }
    });