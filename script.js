function adicionarCarrinho(nomeProduto) {
  alert(`Produto "${nomeProduto}" adicionado ao carrinho!`);
}

function buscarProduto() {
  const termo = document.getElementById('searchInput').value;
  if (termo.trim() === "") {
    alert("Digite algo para buscar!");
    return;
  }
  alert(`Você pesquisou por: ${termo}`);
}