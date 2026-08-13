function welcome() {
    alert("Welcome to my portfolio!");
}

function contact() {
    let name = document.getElementById("name").value;

    if (name == "") {
        alert("Please enter your name");
    } else {
        alert("Hello " + name);
    }
}