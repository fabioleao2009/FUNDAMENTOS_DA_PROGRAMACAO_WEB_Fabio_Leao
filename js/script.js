// Menu mobile, alternância de tema e validação do formulário.
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("menu");
  const botaoMenu = document.getElementById("menu-toggle");
  const botaoTema = document.getElementById("tema-toggle");
  const formulario = document.getElementById("form-contato");
  const feedback = document.getElementById("form-feedback");

  // Abre e fecha o menu em telas menores.
  botaoMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.textContent = aberto ? "×" : "☰";
  });

  // Fecha o menu após selecionar uma seção.
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("aberto");
      botaoMenu.setAttribute("aria-expanded", "false");
      botaoMenu.textContent = "☰";
    });
  });

  // Alterna entre os temas claro e escuro.
  botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("tema-escuro");
    const escuro = document.body.classList.contains("tema-escuro");
    botaoTema.textContent = escuro ? "☀" : "☾";
    botaoTema.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
  });

  // Atualiza automaticamente o ano exibido no rodapé.
  document.getElementById("ano").textContent = new Date().getFullYear();

  // Valida os campos e simula o envio, conforme solicitado na atividade.
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    feedback.classList.remove("sucesso");

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!nome || !email || !mensagem) {
      feedback.textContent = "Preencha todos os campos antes de enviar.";
      return;
    }

    if (!formatoEmail.test(email)) {
      feedback.textContent = "Informe um endereço de e-mail válido.";
      return;
    }

    // Não há servidor conectado: a confirmação é uma simulação local.
    formulario.reset();
    feedback.textContent = "Mensagem enviada com sucesso! (simulação)";
    feedback.classList.add("sucesso");
  });
});
