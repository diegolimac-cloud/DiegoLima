// MENU RESPONSIVO
const menu = document.querySelector("nav");

function toggleMenu() {
    menu.classList.toggle("show");
}

// VALIDAÇÃO FORMULÁRIO
document.getElementById("formContato").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();

    if(!nome || !email || !mensagem) {
        alert("Preencha todos os campos!");
        return;
    }

    let emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailValido.test(email)) {
        alert("Digite um email válido!");
        return;
    }

    alert("Mensagem enviada com sucesso!");
    this.reset();
});

// TEMA ESCURO
function alternarTema() {
    document.body.classList.toggle("dark");
}