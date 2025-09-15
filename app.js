//  ------By built-in Methods---->
    function palindromeChecker1() {
        let userInput = prompt("Enter any word I will check if its palindrome or not")
        let palindromeCheck = userInput.split('').reverse().join('')

        if (palindromeCheck === userInput) {
            alert(`${userInput} = ${palindromeCheck} \n Your Word is palindrome 🥳`)
        }
        else {
            alert(`${userInput} = ${palindromeCheck} \n Your Word is not palindrome 😥`)
            let confirmUser = confirm("You want to try more?")
            if (confirmUser == true) {
                palindromeChecker1()
            }

        }
    }



    //   ------By Custom loops---->
    function palindromeChecker2() {
        let userInput = prompt("Enter any word I will check if its palindrome or not")
        let palindromeCheck = ""
        for (let i = userInput.length - 1; i >= 0; i--) {
            palindromeCheck += userInput[i]
        }
        if (palindromeCheck === userInput) {
            alert(`${userInput} = ${palindromeCheck} \n Your Word is palindrome 🥳`)
        }
        else {
            alert(`${userInput} = ${palindromeCheck} \n Your Word is not palindrome 😥`)
            let confirmUser = confirm("You want to try more?")
            if (confirmUser == true) {
                palindromeChecker2()
            }

        }
    }
 