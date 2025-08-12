document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-comentario');
  const nomeInput = document.getElementById('nome');
  const comentarioInput = document.getElementById('comentario');
  const listaComentarios = document.getElementById('comentarios');

  let comentarios = JSON.parse(localStorage.getItem('comentarios')) || [];
  renderizarComentarios();

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = nomeInput.value.trim();
    const texto = comentarioInput.value.trim();
    const data = new Date().toLocaleString('pt-BR');

    if (nome && texto) {
      const novoComentario = { nome, texto, data };
      comentarios.unshift(novoComentario);
      localStorage.setItem('comentarios', JSON.stringify(comentarios));

      renderizarComentarios();

      nomeInput.value = '';
      comentarioInput.value = '';
    }
  });

  function renderizarComentarios() {
    listaComentarios.innerHTML = '';

    comentarios.forEach((c, index) => {
      const div = document.createElement('div');
      div.classList.add('comentario');

      div.innerHTML = `
        <strong>${c.nome}</strong>
        <small>${c.data}</small>
        <p>${c.texto}</p>
        <button class="btn-excluir" data-index="${index}">Excluir</button>
      `;

      listaComentarios.appendChild(div);
    });

    // Ativar botões de excluir
    document.querySelectorAll('.btn-excluir').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const i = e.target.getAttribute('data-index');
        comentarios.splice(i, 1);
        localStorage.setItem('comentarios', JSON.stringify(comentarios));
        renderizarComentarios();
      });
    });
  }
});
