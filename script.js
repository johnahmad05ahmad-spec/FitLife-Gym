// Contact Form Handling
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".contact-form");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // page reload stop

        const name = form.querySelector('input[type="text"]').value.trim();
        const email = form.querySelector('input[type="email"]').value.trim();
        const message = form.querySelector("textarea").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill all fields!");
            return;
        }

        // simple email validation
        if (!email.includes("@")) {
            alert("Please enter a valid email!");
            return;
        }

        alert("Thank you! Your message has been sent successfully.");

        form.reset(); // clear form
    });

});
const regForm = document.querySelector(".form");
function submitForm(e){
    e.preventDefault();
    const name = document.querySelector("name");
    const email = document.querySelector("email");
    const message = document.querySelector("message");
    name.setAttribute("placeholder" , "Enter your name");
    email.setAttribute("placeholder" , "Enter your email");
    message.setAttribute("placeholder" , "Message...");
    validation();
}

function validation(){
    if(name == ""){
        alert("Enter your name");
        return false;
    }
    else if(email == ""){
        alert("Enter your email");
        return false;
    }
    else if(message == ""){
        alert("Wrtie your subject");
        return false;
    }
    else{
        alert("Your message has been send.");
        return true;
    }
}
