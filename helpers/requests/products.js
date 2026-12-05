import http from 'k6/http';
import { Trend, Counter, Rate } from 'k6/metrics';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export const postProdutoDuration = new Trend('post_produto_duration');
export const postProdutoReqs = new Counter('post_produto_reqs');
export const postProdutoFailed = new Rate('post_produto_failed');

export const getProdutoDuration = new Trend('get_produto_duration');
export const getProdutoReqs = new Counter('get_produto_reqs');
export const getProdutoFailed = new Rate('get_produto_failed');

export function listarProdutos() {
  const response = http.get(`${BASE_URL}/products`);

  getProdutoDuration.add(response.timings.duration);
  getProdutoReqs.add(1);
  getProdutoFailed.add(response.status !== 200);

  return response;
}

export function criarProduto(produto, token) {
  const response = http.post(
    `${BASE_URL}/products`,
    JSON.stringify(produto),
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    }
  );

  postProdutoDuration.add(response.timings.duration);
  postProdutoReqs.add(1);
  postProdutoFailed.add(response.status !== 201);

  return response;
}