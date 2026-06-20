import { getGreeting, formatName } from "./greetingService.js";
import { traduzir } from "./tradutorService.js";

const form = document.querySelector("#meu-formulario");
const resultado = document.querySelector("#resultado");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.querySelector("#nome").value;
    const sobrenome = document.querySelector("#sobrenome").value;
    const momento = document.querySelector("#momento").value;

    const saudacaoIngles = getGreeting(momento);

    const saudacaoTraduzida = traduzir(saudacaoIngles);

    const nomeCompleto = formatName(nome, sobrenome);

    resultado.textContent = `${saudacaoTraduzida}, ${nomeCompleto}!`;
})

