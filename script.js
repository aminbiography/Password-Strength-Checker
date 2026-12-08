/*
 * Password Strength Checker
 * Client-side validation and button event handlers.
 * Author: Mohammad Aminul Islam
*/

// Function to check the password strength
        function checkPasswordStrength(password) {
             // Check password length
            if (password.length < 1) {
            return "Create a unique 8+ character password using uppercase, lowercase, numbers, and symbols, such as Uikgf1P$25.";
            }

            // Check password length
            if (password.length < 8) {
                return "Password is too short! It should be at least 8 characters long.";
            }
            
            // Check for at least one uppercase letter
            if (!/[A-Z]/.test(password)) {
                return "Password should include at least one uppercase letter.";
            }
            
            // Check for at least one lowercase letter
            if (!/[a-z]/.test(password)) {
                return "Password should include at least one lowercase letter.";
            }
            
            // Check for at least one digit
            if (!/[0-9]/.test(password)) {
                return "Password should include at least one digit.";
            }
            
            // Check for at least one special character
            if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
                return "Password should include at least one special character.";
            }
            
            // If all conditions are met
            return "Password is strong!";
        }
    
        // Event listener for checking password strength
        document.getElementById("checkButton").addEventListener("click", function() {
            var password = document.getElementById("password").value;
            var result = checkPasswordStrength(password);
            document.getElementById("result").innerText = result;
        });
    
        // Event listener for refreshing the input and result
        document.getElementById("refreshButton").addEventListener("click", function() {
            document.getElementById("password").value = ""; 
            document.getElementById("result").innerText = ""; 
        });

/* Type and erase the footer attribution continuously (infinite loop). */
document.addEventListener("DOMContentLoaded", function () {
    const footerText = document.getElementById("footer-text");
    const attribution = "@ Mohammad Aminul Islam";

    // Stop safely if the footer element is not present.
    if (!footerText) return;

    // Show the complete text without animation when reduced motion is preferred.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        footerText.textContent = attribution;
        return;
    }

    let characterIndex = 0;
    let isDeleting = false;

    // Type forward, pause when complete, then erase and repeat forever.
    function animateFooterText() {
        footerText.textContent = attribution.slice(0, characterIndex);

        if (!isDeleting && characterIndex < attribution.length) {
            characterIndex += 1;
            window.setTimeout(animateFooterText, 95);
            return;
        }

        if (!isDeleting && characterIndex === attribution.length) {
            isDeleting = true;
            window.setTimeout(animateFooterText, 1200);
            return;
        }

        if (isDeleting && characterIndex > 0) {
            characterIndex -= 1;
            window.setTimeout(animateFooterText, 55);
            return;
        }

        isDeleting = false;
        window.setTimeout(animateFooterText, 450);
    }

    animateFooterText();
});
