function palindromeChecker1() {
    let userInput = document.getElementsByTagName('input')[0].value;
    let result = "";

    if (userInput === "") {
        result = "Please Enter a Word";
    } else {
        let palindromeCheck = userInput.split('').reverse().join('');
        if (palindromeCheck === userInput) {
            result = `${userInput} is a palindrome 🥳`;
        } else {
            result = `${userInput} is not a palindrome 😥`;
        }
    }

    let palindromeText = document.getElementById("palindrometext");
    palindromeText.innerHTML = result;

const chars = [...palindromeText.textContent].length;  

    palindromeText.style.animation = "none";
    palindromeText.offsetHeight; 

    palindromeText.style.setProperty("--chars", chars + "ch");
    palindromeText.style.animation = `typing 4s steps(${chars}, end) forwards, blink .7s step-end infinite`;
}
