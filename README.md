# Testes de Performance - E-commerce Performance Lab

## 1. Sobre o projeto

Este projeto foi desenvolvido como atividade prática de testes de performance utilizando o K6 e a API E-commerce Performance Lab, disponibilizada pelo professor: https://github.com/tiagotaq/ecommerce_performance_lab_api

O objetivo é aplicar diferentes conceitos de testes de performance, simulando acessos simultâneos à API e avaliando o comportamento das operações de listagem e criação de produtos.

Foram implementados dois modelos de execução:

- **Modelo fechado (Closed Model):** controla a carga por meio da quantidade de usuários virtuais (VUs).
- **Modelo aberto (Open Model):** controla a carga por meio da taxa de início das iterações.

O projeto também contempla geração dinâmica de dados, autenticação, reutilização de token, carregamento de dados externos, métricas customizadas, thresholds, modularização dos scripts e geração de relatórios HTML.

## 2. Tecnologias utilizadas

- **K6:** ferramenta utilizada para implementar e executar os testes de performance.
- **JavaScript:** linguagem utilizada para desenvolver os scripts de teste e os módulos auxiliares.
- **PowerShell:** terminal utilizado para configurar as variáveis de ambiente e executar os testes.

## 3. API utilizada

Foi utilizada a API E-commerce Performance Lab, disponibilizada pelo professor.

A API é uma aplicação REST desenvolvida com Node.js e Express, que utiliza armazenamento em memória para os dados.

O endereço local utilizado durante os testes foi:

`http://localhost:3000`

### Endpoints utilizados

| Método | Endpoint | Finalidade |
|---|---|---|
| POST | `/auth/login` | Realizar a autenticação e obter o token JWT. |
| GET | `/products` | Listar os produtos cadastrados. |
| POST | `/products` | Cadastrar um novo produto. |

A operação de criação de produtos exige autenticação. Por isso, o token obtido no login é reutilizado no cabeçalho das requisições POST.

## 4. Estrutura do projeto

A organização dos arquivos foi realizada para separar as responsabilidades dos scripts de teste, das requisições HTTP, da geração de dados e dos arquivos externos.

```text
K6 project/
│
├── README.md
│
├── fixtures/
│   └── produtos.json
│
├── helpers/
│   ├── generators.js
│   │
│   └── requests/
│       ├── auth.js
│       └── products.js
│
└── tests/
    ├── test.js
    ├── relatorio-aberto.html
    └── relatorio-fechado.html
```

### Responsabilidade dos arquivos

| Arquivo | Responsabilidade |
|---|---|
| `tests/test.js` | Configuração dos cenários, execução dos fluxos, autenticação inicial, carregamento dos dados e validações. |
| `helpers/requests/auth.js` | Implementação da requisição de autenticação. |
| `helpers/requests/products.js` | Implementação das requisições de listagem e criação de produtos, além da coleta de métricas customizadas. |
| `helpers/generators.js` | Geração de dados dinâmicos para evitar nomes repetidos nos produtos cadastrados. |
| `fixtures/produtos.json` | Conjunto de dados externos utilizado durante os testes. |
| `tests/relatorio-aberto.html` | Relatório HTML gerado a partir da execução do modelo aberto. |
| `tests/relatorio-fechado.html` | Relatório HTML gerado a partir da execução do modelo fechado. |

## 5. Preparação do ambiente

### 5.1. API

Antes de executar os testes, é necessário iniciar a API E-commerce Performance Lab disponibilizada pelo professor.

No diretório da API, executar:

```bash
npm install
npm start
```

Após a inicialização, a API estará disponível em:

`http://localhost:3000`

### 5.2. K6

O K6 precisa estar instalado e disponível no terminal.

Para verificar a instalação:

```powershell
k6 version
```

## 6. Execução dos testes

Os testes são executados a partir da pasta `tests` do projeto.

Antes de executar os testes, certifique-se de que a API esteja em funcionamento.

### 6.1. Modelo fechado (Closed Model)

No PowerShell, dentro da pasta `tests`:

```powershell
$env:MODE="closed"
$env:BASE_URL="http://localhost:3000"
k6 run .\test.js
```

### 6.2. Modelo aberto (Open Model)

No PowerShell, dentro da pasta `tests`:

```powershell
$env:MODE="open"
$env:BASE_URL="http://localhost:3000"
k6 run .\test.js
```

### 6.3. Geração dos relatórios HTML com Web Dashboard

O K6 disponibiliza um Web Dashboard nativo que permite acompanhar visualmente as métricas durante a execução dos testes e exportar relatórios em HTML ao final.

Para utilizar esse recurso, são configuradas as seguintes variáveis de ambiente:

| Variável | Finalidade |
|---|---|
| `K6_WEB_DASHBOARD` | Habilita o Web Dashboard do K6. |
| `K6_WEB_DASHBOARD_EXPORT` | Define o nome do arquivo HTML que será exportado. |

**Gerar relatório do modelo fechado:**

No PowerShell, dentro da pasta `tests`:

```powershell
$env:MODE="closed"
$env:K6_WEB_DASHBOARD="true"
$env:K6_WEB_DASHBOARD_EXPORT="relatorio-fechado.html"
k6 run .\test.js
```

**Gerar relatório do modelo aberto:**

```powershell
$env:MODE="open"
$env:K6_WEB_DASHBOARD="true"
$env:K6_WEB_DASHBOARD_EXPORT="relatorio-aberto.html"
k6 run .\test.js
```

Ao finalizar cada teste, o K6 exporta o relatório HTML com as métricas da execução.

Os arquivos são salvos no diretório atual do terminal. Como os comandos são executados dentro da pasta `tests`, os relatórios ficam armazenados nessa pasta.

Os relatórios permitem visualizar indicadores como:

- **Request Rate:** taxa de requisições realizadas.
- **Request Duration P95:** percentil 95 do tempo de resposta das requisições.
- **Request Failed:** proporção de requisições que apresentaram falhas.

Os relatórios gerados nesta atividade são:

- `tests/relatorio-fechado.html`
- `tests/relatorio-aberto.html`

A geração dos relatórios utiliza o recurso nativo do K6, sem necessidade de instalar bibliotecas adicionais ou modificar o script `test.js`.

### 6.4. Variáveis de ambiente disponíveis

| Variável | Finalidade | Valor padrão |
|---|---|---|
| `MODE` | Define o modelo de carga executado. | `closed` |
| `BASE_URL` | Define o endereço da API. | `http://localhost:3000` |
| `LOGIN_EMAIL` | Define o e-mail utilizado na autenticação. | `admin@ecommerce.local` |
| `LOGIN_PASSWORD` | Define a senha utilizada na autenticação. | `123456` |

As credenciais padrão são as credenciais de demonstração disponibilizadas pela API.

As variáveis são configuradas diretamente pelo PowerShell.

## 7. Aplicação dos conceitos exigidos

Nesta seção são apresentados os conceitos solicitados na atividade e os respectivos arquivos, funções e configurações em que foram aplicados.

### 7.1. Ramp-up e Ramp-down

**Arquivo:** `tests/test.js`

Os conceitos de ramp-up e ramp-down foram implementados por meio da propriedade `stages`, presente na configuração dos cenários de execução.

O ramp-up representa o aumento gradual da carga, enquanto o ramp-down representa sua redução gradual.

**No modelo fechado (`ramping-vus`):**

```javascript
stages: [
  { duration: '10s', target: 10 },
  { duration: '30s', target: 10 },
  { duration: '10s', target: 0 },
],
```

Nesse cenário:

- Nos primeiros 10 segundos, a quantidade de usuários virtuais aumenta de 0 para 10.
- Durante os 30 segundos seguintes, a quantidade permanece em 10 VUs.
- Nos últimos 10 segundos, a quantidade de VUs é reduzida até 0.

**No modelo aberto (`ramping-arrival-rate`):**

```javascript
stages: [
  { duration: '10s', target: 5 },
  { duration: '30s', target: 10 },
  { duration: '10s', target: 0 },
],
```

Nesse cenário:

- Nos primeiros 10 segundos, a taxa aumenta de 0 para 5 iterações por segundo.
- Durante os 30 segundos seguintes, aumenta até atingir 10 iterações por segundo.
- Nos últimos 10 segundos, a taxa é reduzida até 0.

### 7.2. Think Time

**Arquivo:** `tests/test.js`

O Think Time foi implementado por meio da função `sleep()`, disponibilizada pelo K6.

```javascript
sleep(0.5);
```

A função estabelece uma pausa de meio segundo entre as operações realizadas durante uma iteração.

No fluxo de teste, a pausa é aplicada após a listagem de produtos e após a criação de um produto.

Esse intervalo representa um tempo de espera entre as ações executadas pelo usuário virtual.

### 7.3. Checks

**Arquivo:** `tests/test.js`

Os checks foram implementados por meio da função `check()`, utilizada para validar as respostas das requisições HTTP.

**Validação da autenticação:**

```javascript
const loginSuccess = check(response, {
  'POST /auth/login - status 200': (r) => r.status === 200,
  'POST /auth/login - token recebido': () => !!token,
});
```

São verificadas a resposta HTTP 200 e a existência do token retornado pela API.

**Validação da listagem de produtos:**

```javascript
check(resGet, {
  'GET /products - status 200': (r) => r.status === 200,
});
```

**Validação da criação de produtos:**

```javascript
check(resPost, {
  'POST /products - status 201': (r) => r.status === 201,
});
```

Os checks permitem verificar se as operações realizadas durante o teste retornaram os resultados esperados.

### 7.4. Thresholds

**Arquivo:** `tests/test.js`

Os thresholds foram configurados na propriedade `thresholds` do objeto `options`.

```javascript
thresholds: {
  http_req_failed: ['rate<0.05'],
  http_req_duration: ['p(95)<400'],
  checks: ['rate>0.95'],

  post_produto_duration: ['p(95)<400'],
  post_produto_failed: ['rate<0.05'],

  get_produto_duration: ['p(95)<400'],
  get_produto_failed: ['rate<0.05'],
},
```

Os critérios definidos foram:

| Métrica | Critério | Objetivo |
|---|---|---|
| `http_req_failed` | `rate<0.05` | Manter a taxa de falhas HTTP abaixo de 5%. |
| `http_req_duration` | `p(95)<400` | Manter o percentil 95 da duração das requisições abaixo de 400 ms. |
| `checks` | `rate>0.95` | Garantir mais de 95% de checks aprovados. |
| `post_produto_duration` | `p(95)<400` | Avaliar o tempo de resposta da operação POST. |
| `post_produto_failed` | `rate<0.05` | Manter a taxa de falhas da operação POST abaixo de 5%. |
| `get_produto_duration` | `p(95)<400` | Avaliar o tempo de resposta da operação GET. |
| `get_produto_failed` | `rate<0.05` | Manter a taxa de falhas da operação GET abaixo de 5%. |

O percentil 95 representa o tempo dentro do qual 95% das requisições foram concluídas.

Portanto, o critério `p(95)<400` estabelece que 95% das requisições avaliadas devem apresentar duração inferior a 400 ms.

### 7.5. Geração dinâmica de dados

**Arquivo:** `helpers/generators.js`

A geração dinâmica de dados foi implementada por meio da função `gerarProdutoUnico()`.

```javascript
export function gerarProdutoUnico(produto, vu, iteracao) {
  return {
    ...produto,
    name: `${produto.name}-${Date.now()}-${vu}-${iteracao}`,
  };
}
```

A função recebe um produto base e gera um novo nome utilizando:

- O nome original do produto.
- `Date.now()`: timestamp atual.
- `__VU`: identificador do usuário virtual.
- `__ITER`: número da iteração executada pelo usuário virtual.

Essa combinação permite gerar nomes diferentes para os produtos cadastrados durante a execução do teste.

**Arquivo:** `tests/test.js`

A função é chamada antes da requisição de criação:

```javascript
const produto = gerarProdutoUnico(
  produtoBase,
  __VU,
  __ITER
);
```

Dessa forma, os dados utilizados na criação dos produtos são dinamicamente modificados durante o teste.

### 7.6. Reutilização de dados de outra requisição

**Arquivos:** `helpers/requests/auth.js`, `tests/test.js` e `helpers/requests/products.js`

A reutilização de dados entre requisições foi aplicada por meio da autenticação e do compartilhamento do token JWT.

**Arquivo:** `helpers/requests/auth.js`

A função `login()` realiza uma requisição POST para o endpoint `/auth/login`.

```javascript
export function login() {
  return http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify({
      email: __ENV.LOGIN_EMAIL || 'admin@ecommerce.local',
      password: __ENV.LOGIN_PASSWORD || '123456',
    }),
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
}
```

**Arquivo:** `tests/test.js`

A função `setup()` executa a autenticação antes das iterações do teste, extrai o token da resposta e retorna esse dado.

```javascript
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
```

O token retornado pelo `setup()` é recebido como parâmetro na função principal:

```javascript
export default function (data) {
```

**Arquivo:** `helpers/requests/products.js`

Na função `criarProduto()`, o token é utilizado no cabeçalho `Authorization`:

```javascript
headers: {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`,
},
```

Assim, um dado obtido em uma requisição anterior é reutilizado em outra requisição, permitindo executar operações que exigem autenticação.

### 7.7. Variáveis de ambiente

**Arquivos:** `tests/test.js`, `helpers/requests/auth.js` e `helpers/requests/products.js`

As variáveis de ambiente são acessadas por meio de `__ENV`, disponibilizado pelo K6.

**Arquivo:** `tests/test.js`

A variável `MODE` determina qual modelo de carga será executado:

```javascript
const mode = __ENV.MODE || 'closed';
```

O valor é utilizado na configuração dos cenários para selecionar entre `ramping-vus` e `ramping-arrival-rate`.

**Arquivos:** `helpers/requests/auth.js` e `helpers/requests/products.js`

A variável `BASE_URL` define o endereço utilizado nas requisições HTTP:

```javascript
const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
```

**Arquivo:** `helpers/requests/auth.js`

As variáveis `LOGIN_EMAIL` e `LOGIN_PASSWORD` permitem configurar as credenciais utilizadas na autenticação:

```javascript
email: __ENV.LOGIN_EMAIL || 'admin@ecommerce.local',
password: __ENV.LOGIN_PASSWORD || '123456',
```

**Execução pelo PowerShell:**

```powershell
$env:MODE="closed"
$env:BASE_URL="http://localhost:3000"
k6 run .\test.js
```

As variáveis podem ser alteradas conforme o modelo e o ambiente em que o teste será executado.

### 7.8. Data Driven Test com SharedArray

**Arquivos:** `fixtures/produtos.json` e `tests/test.js`

O Data Driven Test foi implementado utilizando um arquivo JSON externo para fornecer os dados utilizados durante a execução dos testes.

**Arquivo:** `fixtures/produtos.json`

Contém uma lista de 50 produtos, com informações como:

- Nome.
- Descrição.
- Identificador da categoria.
- Preço.
- Estoque.

**Arquivo:** `tests/test.js`

O carregamento dos dados é realizado por meio da classe `SharedArray`:

```javascript
const produtos = new SharedArray('produtos', function () {
  return JSON.parse(open('../fixtures/produtos.json'));
});
```

A função `open()` realiza a leitura do arquivo JSON, enquanto `JSON.parse()` converte seu conteúdo para uma estrutura de dados utilizável pelo JavaScript.

O `SharedArray` permite compartilhar os dados carregados entre os usuários virtuais, evitando que cada VU mantenha uma cópia independente do conjunto de dados.

A seleção do produto utilizado em cada iteração é realizada por:

```javascript
const indice = __ITER % produtos.length;
const produtoBase = produtos[indice];
```

Dessa maneira, os produtos são selecionados a partir do conjunto de dados externo, alternando os registros conforme as iterações.

### 7.9. setup()

**Arquivos:** `tests/test.js` e `helpers/requests/auth.js`

A função `setup()` está implementada no arquivo principal `tests/test.js`.

Ela é executada uma vez antes do início das iterações dos cenários de teste.

Sua responsabilidade é:

1. Executar a função `login()`.
2. Obter a resposta da autenticação.
3. Extrair o token JWT.
4. Validar o status da resposta e a existência do token.
5. Retornar o token para as iterações do teste.

A função `login()` utilizada pelo `setup()` está modularizada no arquivo `helpers/requests/auth.js`.

O token retornado é disponibilizado como argumento `data` na função principal do teste.

### 7.10. Métricas customizadas

**Arquivo:** `helpers/requests/products.js`

As métricas customizadas foram implementadas utilizando as classes `Trend`, `Counter` e `Rate`, disponibilizadas pelo módulo `k6/metrics`.

```javascript
import { Trend, Counter, Rate } from 'k6/metrics';
```

Foram criadas métricas específicas para acompanhar as operações GET e POST.

**Métricas da listagem de produtos:**

```javascript
export const getProdutoDuration = new Trend('get_produto_duration');
export const getProdutoReqs = new Counter('get_produto_reqs');
export const getProdutoFailed = new Rate('get_produto_failed');
```

**Métricas da criação de produtos:**

```javascript
export const postProdutoDuration = new Trend('post_produto_duration');
export const postProdutoReqs = new Counter('post_produto_reqs');
export const postProdutoFailed = new Rate('post_produto_failed');
```

As métricas são alimentadas dentro das funções responsáveis pelas requisições.

**Na função `listarProdutos()`:**

```javascript
getProdutoDuration.add(response.timings.duration);
getProdutoReqs.add(1);
getProdutoFailed.add(response.status !== 200);
```

**Na função `criarProduto()`:**

```javascript
postProdutoDuration.add(response.timings.duration);
postProdutoReqs.add(1);
postProdutoFailed.add(response.status !== 201);
```

Cada tipo de métrica possui uma finalidade:

| Tipo | Finalidade |
|---|---|
| `Trend` | Registrar os valores de duração das requisições. |
| `Counter` | Contabilizar a quantidade de requisições realizadas. |
| `Rate` | Registrar a proporção de operações que apresentaram falhas. |

**Arquivo:** `tests/test.js`

Os thresholds das métricas customizadas também são definidos na propriedade `thresholds`, permitindo estabelecer critérios específicos para as operações GET e POST.

### 7.11. Modelo fechado (Closed Model)

**Arquivo:** `tests/test.js`

O modelo fechado foi implementado utilizando o executor `ramping-vus`.

```javascript
{
  executor: 'ramping-vus',
  startVUs: 0,
  stages: [
    { duration: '10s', target: 10 },
    { duration: '30s', target: 10 },
    { duration: '10s', target: 0 },
  ],
}
```

Nesse modelo, a carga é controlada pela quantidade de usuários virtuais.

Cada VU executa uma iteração e, após concluir suas operações e os tempos de espera definidos, pode iniciar uma nova iteração.

Portanto, o ritmo de chegada das requisições depende do tempo necessário para cada usuário virtual concluir seu fluxo.

### 7.12. Modelo aberto (Open Model)

**Arquivo:** `tests/test.js`

O modelo aberto foi implementado utilizando o executor `ramping-arrival-rate`.

```javascript
{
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
```

Nesse modelo, a carga é controlada pela taxa de início das iterações, e não pela quantidade fixa de usuários virtuais.

O K6 procura iniciar as iterações conforme a taxa configurada, independentemente do tempo de resposta da API.

As propriedades `preAllocatedVUs` e `maxVUs` definem, respectivamente, a quantidade inicial de VUs reservados e o limite máximo de VUs que podem ser utilizados para sustentar a taxa de chegada configurada.

### 7.13. Modularização dos testes

**Arquivos:** `tests/test.js`, `helpers/requests/auth.js`, `helpers/requests/products.js` e `helpers/generators.js`

A modularização foi aplicada por meio da separação das responsabilidades em diferentes arquivos.

Cada módulo concentra uma parte específica da implementação.

**`tests/test.js`**

É o arquivo principal responsável por:

- Importar as funções auxiliares.
- Carregar os dados externos.
- Configurar os cenários de execução.
- Definir os thresholds.
- Executar o processo de autenticação por meio do `setup()`.
- Controlar o fluxo das iterações.
- Realizar as validações com `check()`.

**`helpers/requests/auth.js`**

Concentra a lógica de autenticação, disponibilizando a função `login()` para realizar a requisição ao endpoint `/auth/login`.

**`helpers/requests/products.js`**

Concentra as operações relacionadas aos produtos:

- `listarProdutos()`: realiza a requisição GET para `/products`.
- `criarProduto()`: realiza a requisição POST para `/products`.

Também concentra a declaração e a alimentação das métricas customizadas dessas operações.

**`helpers/generators.js`**

Concentra a função `gerarProdutoUnico()`, responsável pela geração dinâmica dos dados utilizados na criação dos produtos.

Essa organização separa as responsabilidades, facilita a manutenção do código e evita concentrar toda a implementação em um único arquivo.

## 8. Resultados dos testes

Foram executados testes utilizando os dois modelos de carga, com os mesmos critérios de avaliação definidos nos thresholds.

Os resultados apresentados a seguir correspondem às últimas execuções realizadas, que também geraram os relatórios HTML disponibilizados na pasta `tests`.

### 8.1. Resultados do modelo fechado

| Indicador | Resultado |
|---|---:|
| Iterações concluídas | 382 |
| Requisições HTTP | 765 |
| Máximo de VUs | 10 |
| Duração média das iterações | 1,06 s |
| HTTP Request Duration - P95 | 61,71 ms |
| GET Produtos - P95 | 63,01 ms |
| POST Produtos - P95 | 3,15 ms |
| Taxa de falhas HTTP | 0% |
| Taxa de falhas GET | 0% |
| Taxa de falhas POST | 0% |
| Checks aprovados | 100% (766 de 766) |
| Iterações interrompidas | 0 |

### 8.2. Resultados do modelo aberto

| Indicador | Resultado |
|---|---:|
| Iterações concluídas | 299 |
| Requisições HTTP | 599 |
| Taxa média de iterações concluídas | Aproximadamente 5,98 iterações/s |
| Taxa máxima configurada | 10 iterações/s |
| Máximo de VUs utilizados | 11 |
| VUs pré-alocados | 15 |
| Duração da execução | 50 s |
| HTTP Request Duration - P95 | 65,01 ms |
| GET Produtos - P95 | 65,93 ms |
| POST Produtos - P95 | 2,97 ms |
| Taxa de falhas HTTP | 0% |
| Taxa de falhas GET | 0% |
| Taxa de falhas POST | 0% |
| Checks aprovados | 100% (600 de 600) |
| Iterações interrompidas | 0 |

**Observação:** a taxa média de iterações concluídas não representa a taxa máxima configurada no cenário. O executor `ramping-arrival-rate` controla o início das iterações conforme os estágios definidos. Além disso, cada iteração executa duas requisições HTTP: uma GET e uma POST. A autenticação é realizada separadamente pelo `setup()`.

## 9. Análise dos resultados

Os resultados demonstraram que, nas condições de carga utilizadas, a API apresentou tempos de resposta abaixo do limite de 400 ms definido nos thresholds.

Nos dois modelos, o percentil 95 das requisições HTTP permaneceu significativamente abaixo do limite estabelecido.

Também não foram observadas falhas nas requisições HTTP, e todos os checks foram aprovados.

No modelo fechado, a execução foi controlada pela quantidade de usuários virtuais, chegando a 10 VUs.

No modelo aberto, a execução foi controlada pela taxa de início das iterações, com uma taxa máxima configurada de 10 iterações por segundo.

Os resultados representam o comportamento observado durante essas execuções específicas e não garantem o mesmo desempenho em outros ambientes ou condições de carga.

Os relatórios HTML gerados pelo Web Dashboard permitem visualizar graficamente as métricas das execuções, complementando os resultados apresentados no terminal.

## 10. Conclusão

A atividade permitiu aplicar conceitos fundamentais de testes de performance utilizando o K6, explorando diferentes estratégias de geração de carga e validação das operações de uma API REST.

Foram implementados os modelos fechado e aberto, além de mecanismos de autenticação, reutilização de dados, geração dinâmica de informações, carregamento de dados externos, métricas customizadas e thresholds.

A modularização também permitiu organizar o código por responsabilidade, facilitando a leitura e a manutenção dos scripts.

Além disso, foi utilizada a funcionalidade nativa Web Dashboard do K6 para gerar relatórios HTML, permitindo visualizar os principais indicadores de desempenho das execuções.

Os resultados obtidos atenderam aos critérios definidos nos thresholds durante as execuções realizadas, demonstrando o funcionamento dos testes implementados.
