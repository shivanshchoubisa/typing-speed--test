const typingText = document.querySelector(".typing-text p");
const inputField = document.querySelector(".wrapper .input-field");
const time = document.querySelector(".time span b");
const mistakes = document.querySelector(".mistake span");
const wpm = document.querySelector(".wpm span");
const cpm = document.querySelector(".cpm span");
const btn = document.querySelector("button");


// set values
let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistake = 0;
let isTyping = false;


function loadParagraph(){
    const paragraph = ["This is the first sample paragraph. It contains several sentences and demonstrates a basic structure for textual content.",
        "The second paragraph provides an alternative example, showcasing different sentence lengths and vocabulary choices.",
        "Finally, the third paragraph concludes this set of examples, offering a distinct thematic focus or writing style."];

        const randomIndex = Math.floor(Math.random()*paragraph.length);
        typingText.innerHTML = '';
        for(const char of paragraph[randomIndex]){
            console.log(char);
            typingText.innerHTML += `<span>${char}</span>`;
        }
        typingText.querySelectorAll("span")[0].classList.add("active");
        document.addEventListener("keydown", () => inputField.focus())
        typingText.addEventListener("click", () => inputField.focus());
};

// handle user input

function initTyping(){
    const char = typingText.querySelectorAll("span");
    const typedChar = inputField.value.charAt(charIndex);
   
    if(charIndex < char.length && timeLeft > 0){

        if (!isTyping){
            timer = setInterval(initTimer, 1000);
            isTyping = true;
        }


        if(char[charIndex].innerText === typedChar){
            char[charIndex].classList.add("correct");
            console.log("correct");
        }
        else{
            mistake++;
            char[charIndex].classList.add("incorrect");
            console.log("incorrect");
        }
        charIndex++;
        char[charIndex].classList.add("active");
        mistakes.innerText = mistake;
        cpm.innerText = charIndex - mistake;
    }
    else{
        clearInterval(timer);
        inputField.value = "";
    }
    
}

function initTimer(){
    if(timeLeft > 0){
        timeLeft--;
        time.innerText = timeLeft;

        let wpmVal = Math.round((charIndex - mistake)/5 /(maxTime - timeLeft)*60);
        wpm.innerText = wpmVal
    }
    else{
        clearInterval(timer);
    }
}

function reset(){
    loadParagraph();
    clearInterval(timer);
    timeLeft = maxTime;
    time.innerText = timeLeft;
    inputField.value = "";
    charIndex = 0;
    mistake = 0;
    mistakes.innerText = mistake;
    isTyping = false;
    cpm.innerText = 0;
    wpm.innerText = 0;
}


inputField.addEventListener("input",initTyping);
btn.addEventListener("click", reset);
loadParagraph();