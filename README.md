# Biblioteca UI · Pokédex (Entregável 6 – Consumo de API Pública)

App React (Vite) que consome a [PokéAPI](https://pokeapi.co/) usando a biblioteca de componentes
da disciplina (Button, Badge, Input, Card, Alert) estilizada com Tailwind CSS.

## Funcionalidades
- Busca de Pokémon por nome ou número (formulário com `useState`)
- Estados de **loading** (spinner), **error** (falha de conexão/HTTP) e **success** (card com dados)
- Tratamento de **não encontrado** (404) com mensagem amigável e botão **Limpar**
- Carga inicial com `async/await` dentro de `useEffect`

## Como rodar
```bash
npm install
npm run dev
```

## Estrutura
```
src/
  components/  Header, Footer, Card, Button, Badge, Input, Alert, Spinner, PokemonCard
  services/    pokeapi.js
  App.jsx
```

## Reflexão
**Por que o useEffect é o local ideal para chamadas de API? Como o try/catch e o response.ok nos ajudam a lidar com erros de rede e erros HTTP?**

Chamadas de API são *efeitos colaterais*: acessam um sistema externo ao React. Fazer isso direto no corpo do
componente executaria a requisição a cada renderização, e, como atualizar o estado dispara nova renderização,
isso geraria um loop infinito. O `useEffect` roda depois da renderização e, com o array de dependências
(`[]`), executa a busca só quando necessário (por exemplo, uma vez na montagem do componente).
Quando a busca é disparada por uma ação do usuário (botão), o correto é chamar a API no handler do evento.

Os erros têm dois tipos. Erros de rede (sem internet, servidor fora do ar) fazem o `fetch` rejeitar a Promise,
e o `try/catch` captura isso. Já erros HTTP (404, 500) **não** fazem o `fetch` falhar: a Promise resolve normalmente.
Por isso verificamos `response.ok` (ou `response.status`) e lançamos um erro manualmente com `throw new Error()`,
que cai no mesmo `catch`. Assim a interface consegue mostrar o feedback certo para cada situação.
