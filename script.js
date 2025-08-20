// Criar modal dinamicamente
const modal = document.createElement('div');
modal.classList.add('modal');
document.body.appendChild(modal);

// Adicionar imagem dentro do modal
const modalImg = document.createElement('img');
modal.appendChild(modalImg);

// Função que abre o modal com a imagem clicada
function toggleTamanho(elemento) {
  modalImg.src = elemento.src;
  modal.classList.add('ativo');
}

// Fechar modal ao clicar fora da imagem
modal.addEventListener('click', (e) => {
  if (e.target !== modalImg) {
    modal.classList.remove('ativo');
  }
});
