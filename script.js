// Change this to your secret password
const secretPassword = "poppie";

function checkPassword() {

    let password = document.getElementById("password").value;

    if(password === secretPassword){

        window.location.href = "question.html";

    }else{

        alert("❌ Wrong Password!\n\nTry Again ❤️");

    }
}