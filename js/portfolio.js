const tema = document.querySelector(".tema-switch");
const iconeTema = tema.querySelector("span");
const chaveTema = "portfolio-tema";

function definirTema(escuro) {
  document.documentElement.dataset.tema = escuro ? "escuro" : "claro";
  tema.setAttribute("aria-pressed", String(escuro));
  iconeTema.textContent = escuro ? "☀︎" : "☾";
}

let temaSalvo;
try {
  temaSalvo = localStorage.getItem(chaveTema);
} catch {
  // A troca de tema funciona mesmo sem acesso ao armazenamento local.
}

definirTema(temaSalvo !== "claro");
tema.hidden = false;
tema.addEventListener("click", () => {
  const escuro = tema.getAttribute("aria-pressed") !== "true";
  definirTema(escuro);

  try {
    localStorage.setItem(chaveTema, document.documentElement.dataset.tema);
  } catch {
    // A preferência vale para a página atual.
  }
});

const menu = document.querySelector(".menu");
const botaoMenu = menu.querySelector(".botao-menu");
const linksMenu = menu.querySelector(".menu-lista");
const telaPequena = window.matchMedia("(max-width: 980px)");

function definirMenu(aberto) {
  botaoMenu.setAttribute("aria-expanded", String(aberto));
}

menu.classList.add("menu-interativo");
botaoMenu.hidden = false;
botaoMenu.addEventListener("click", () => {
  definirMenu(botaoMenu.getAttribute("aria-expanded") !== "true");
});

linksMenu.addEventListener("click", (evento) => {
  if (telaPequena.matches && evento.target.closest("a")) {
    definirMenu(false);
  }
});

menu.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && botaoMenu.getAttribute("aria-expanded") === "true") {
    definirMenu(false);
    botaoMenu.focus();
  }
});

telaPequena.addEventListener("change", () => definirMenu(false));
