localStorage.setItem("nome", "Gabriela");
localStorage.setItem("idade", "19");
localStorage.setItem("Curso", "Ciencias da Computação");
localStorage.setItem("Campos", "Unicsul");

console.log(localStorage.getItem("nome")); // "Gabriela"
console.log(localStorage.getItem("idade")); // "19"
console.log(localStorage.getItem("Curso")); // "Gabriela"
console.log(localStorage.getItem("Campos")); // "19"

//localStorage.removeItem("idade");

//localStorage.clear("nome");
enviarDados();
function enviarDados() {
    const nome = localStorage.getItem("nome");
    const idade = localStorage.getItem("idade");
    const curso = localStorage.getItem("Curso");
    const campos = localStorage.getItem("Campos");
}
