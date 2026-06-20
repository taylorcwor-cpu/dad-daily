function checkPassword() {
    const password = document.getElementById("passwordInput").value;

    if (password.toLowerCase() === "phoebe") {
        window.location.href = "topsecret.html";
    } else {
        document.body.classList.add("flashRed");
        document.getElementById("errorMessage").innerText = "ACCESS DENIED";

        setTimeout(function () {
            document.body.classList.remove("flashRed");
        }, 300);
    }
}
