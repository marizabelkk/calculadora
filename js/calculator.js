function calcular(operacao){
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    var resultado;
    var simbolo;

    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("alerta").innerHTML =
        "<p style='color:red;'>Digite dois números válidos!</p>";
        return;
    }

    if (operacao === "soma") {
        resultado = num1 + num2;
        simbolo = "+";
    }
    else if (operacao === "sub") {
        resultado = num1 - num2;
        simbolo = "-";
    }
    else if (operacao === "mult") {
        resultado = num1 * num2;
        simbolo = "×";
    }
    else if (operacao === "div") {

        if (num2 === 0) {
            document.getElementById("alerta").innerHTML =
            "<p style='color:red;'>Não pode dividir por zero!</p>";
            return;
        }

        resultado = num1 / num2;
        simbolo = "÷";
    }

    document.getElementById("alerta").innerHTML =
    `<p>${num1} ${simbolo} ${num2} = ${resultado}</p>`;

}