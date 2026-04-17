function calculateAge() {
    let input = document.getElementById("dateInput").value;
    let result = document.getElementById("result");

    if (!input) {
        result.innerText = "Please select your birth date!";
        return;
    }

    let birthDate = new Date(input);
    let today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    let month = today.getMonth() - birthDate.getMonth();
    let day = today.getDate() - birthDate.getDate();

    if (month < 0 || (month === 0 && day < 0)) {
        age--;
    }

    result.innerText = `You are ${age} years old`;
}