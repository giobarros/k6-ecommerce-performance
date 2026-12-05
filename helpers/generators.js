export function gerarProdutoUnico(produto, vu, iteracao) {
  return {
    ...produto,
    name: `${produto.name}-${Date.now()}-${vu}-${iteracao}`,
  };
}