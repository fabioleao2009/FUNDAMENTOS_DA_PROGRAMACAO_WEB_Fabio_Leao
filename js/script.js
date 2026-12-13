const menuToggle = document.getElementById('menu-toggle');
const navegacao = document.getElementById('navegacao');
menuToggle.addEventListener('click', () => {
  const aberto = navegacao.classList.toggle('aberto');
  menuToggle.setAttribute('aria-expanded', String(aberto));
  menuToggle.textContent = aberto ? '×' : '☰';
});
document.querySelectorAll('.navegacao a').forEach(link => {
  link.addEventListener('click', () => {
    navegacao.classList.remove('aberto');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});
document.getElementById('tema-toggle').addEventListener('click', () => {
  document.body.classList.toggle('claro');
});
const formulario = document.getElementById('form-contato');
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();
  const retorno = document.getElementById('mensagem-form');
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!nome || !email || !mensagem) {
    retorno.textContent = 'Preencha seu nome, e-mail e mensagem.';
    retorno.style.color = '#e6a15a';
    return;
  }
  if (!emailValido) {
    retorno.textContent = 'Informe um endereço de e-mail válido.';
    retorno.style.color = '#e6a15a';
    return;
  }
  retorno.textContent = `Obrigado, ${nome}! A validação foi concluída. Este formulário é uma demonstração e não transmite a mensagem.`;
  retorno.style.color = '#69c99a';
  formulario.reset();
});
