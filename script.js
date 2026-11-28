
document.getElementById("myForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let event = document.getElementById("event").value;
    let year = document.querySelector('input[name="year"]:checked');

    let message = document.getElementById("message");

    if (name == "" || email == "" || mobile == "" || event == "" || !year) {
        message.innerHTML = "Please fill all fields!";
        message.style.color = "red";
    } 
    else {
        message.innerHTML = "Registration successful for " + name;
        message.style.color = "green";
    }
});
