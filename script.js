function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    try {
        let expression = document.getElementById("display").value;
        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid");
        }
        document.getElementById("display").value =
            Function('"use strict"; return (' + expression + ')')();
    } catch {
        document.getElementById("display").value = "Error";
    }
}