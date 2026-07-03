script.js
function mostrar(id) {
  // Esconde todas as seções, menos o contato
  document.getElementById('inicio').style.display = 'none';
  document.getElementById('cardapio').style.display = 'none';
  document.getElementById('contato').style.display = 'block';

  // Mostra apenas a escolhida
  document.getElementById(id).style.display = 'block';
}

// Mostra "Início" por padrão
mostrar('inicio');

