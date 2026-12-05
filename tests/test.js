import { sleep, check } from 'k6';
import { SharedArray } from 'k6/data';

import { login } from '../helpers/requests/auth.js';

import {
  listarProdutos,
  criarProduto,
} from '../helpers/requests/products.js';

import { gerarProdutoUnico } from '../helpers/generators.js';

const produtos = new SharedArray('produtos', function () {
  return JSON.parse(open('../fixtures/produtos.json'));
});

const mode = __ENV.MODE || 'closed';

export const options = {
  scenarios: {
    products: mode === 'open'
      ? {
          executor: 'ramping-arrival-rate',
          startRate: 0,
          timeUnit: '1s',
          preAllocatedVUs: 15,
          maxVUs: 30,
          stages: [
            { duration: '10s', target: 5 },
            { duration: '30s', target: 10 },
            { duration: '10s', target: 0 },
          ],
        }
      : {
          executor: 'ramping-vus',
          startVUs: 0,
          stages: [
            { duration: '10s', target: 10 },
            { duration: '30s', target: 10 },
            { duration: '10s', target: 0 },
          ],
        },
  },

  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<400'],
    checks: ['rate>0.95'],

    post_produto_duration: ['p(95)<400'],
    post_produto_failed: ['rate<0.05'],

    get_produto_duration: ['p(95)<400'],
    get_produto_failed: ['rate<0.05'],
  },
};

export function setup() {
  const response = login();
  const token = response.json('token');

  const loginSuccess = check(response, {
    'POST /auth/login - status 200': (r) => r.status === 200,
    'POST /auth/login - token recebido': () => !!token,
  });

  if (!loginSuccess || !token) {
    throw new Error('Falha na autenticação');
  }

  return { token };
}

export default function (data) {

  const indice = __ITER % produtos.length;
  const produtoBase = produtos[indice];

  const resGet = listarProdutos();

  check(resGet, {
    'GET /products - status 200': (r) => r.status === 200,
  });

  sleep(0.5);

  const produto = gerarProdutoUnico(
    produtoBase,
    __VU,
    __ITER
  );

  const resPost = criarProduto(produto, data.token);

  check(resPost, {
    'POST /products - status 201': (r) => r.status === 201,
  });

  sleep(0.5);
}