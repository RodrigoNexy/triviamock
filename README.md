# Trivion - Autoatendimento Bar

Sistema de autoatendimento para bar, focado em totem (navegador desktop/tablet). Código simples, organizado e fácil de testar. Sem backend real — dados mockados e pagamento simulado.

## Como rodar

```bash
npm install
npm run dev
```

Abre no navegador (ex.: `http://localhost:5173`). Para build de produção:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```
src/
├── types/          # Tipos do domínio (Produto, ItemCarrinho, Categoria)
├── services/       # Camada de dados (inversão de dependência)
│   ├── ports/      # Abstrações (IProdutoRepository, IProdutoService)
│   ├── repositories/  # Implementações concretas (JsonProdutoRepository)
│   ├── ProdutoService.ts
│   └── produtosService.ts  # Composição e API pública
├── context/        # Estado global e injeção de dependência
│   ├── CartContext.tsx
│   └── ProdutoServiceContext.tsx
├── hooks/          # Lógica reutilizável (useMenuPageData)
├── components/     # Atomic Design
│   ├── atoms/      # Button, Input, IconBebida
│   ├── molecules/  # QuantitySelector
│   └── organisms/  # Header, CategoryTabs, SearchBar, ProductCard, CartItemCard, TecladoVirtual
├── pages/          # Telas (MenuPage, CartPage, PaymentPage, PaymentCartaoPage)
└── App.tsx
```

- **`src/types/`** — Tipos do domínio (Produto, ItemCarrinho, Categoria).
- **`src/services/`** — Camada que simula backend. Separação em portas (interfaces), repositórios (JSON) e serviço de domínio (regras de filtro).
- **`src/context/`** — Estado global (CartContext) e injeção do ProdutoService (DIP).
- **`src/hooks/`** — Lógica de UI extraída das páginas (ex.: `useMenuPageData`).
- **`src/components/`** — Atomic Design: atoms → molecules → organisms.
- **`src/pages/`** — Telas: MenuPage, CartPage, PaymentPage (PIX), PaymentCartaoPage (débito/crédito).
- **`public/`** — Assets estáticos: `TrivionLogo.jpeg`, `produtos.json`.

## Padrões de código

- **SOLID** — SRP (cada classe/hook com uma responsabilidade), OCP (extensível sem alterar o existente), DIP (páginas dependem de abstrações via context).
- **Atomic Design** — Componentes organizados em atoms, molecules e organisms.
- **Inversão de dependência** — `IProdutoRepository` e `IProdutoService` como portas; implementações injetadas no `App` via provider.
- **Custom hooks** — Lógica de dados e estado concentrada em hooks (`useMenuPageData`, `useCart`, `useProdutoService`).
- **Sem duplicação** — Estilos de botão (`btn-azul`), formatação de preço e mapeamento de categorias centralizados.

## Fluxo

1. **Cardápio** — Categorias horizontais, busca por nome, grid de produtos com +/- e “Adicionar”.
2. **Carrinho** — Lista de itens, quantidade ajustável, remover item, total, “Finalizar”, “Fechar”, “Limpar carrinho”.
3. **Pagamento (mock)** — Nome, CPF, botão “Gerar PIX” (apenas simula; não chama API). Teclado virtual para touch.

## Dados

Produtos vêm de `public/produtos.json` (estrutura do JSON: `SuperGrupo`, `Grupo`, `CodigoInterno`, `Descricao`, `valor`). Categorias são os valores únicos de `Grupo`.

## Evolução futura

- Trocar `produtosService` por chamadas a uma API real.
- Substituir simulação do PIX por integração real (mantendo a mesma interface da tela).
- Incluir imagens reais nos produtos (hoje usa ícones da `lucide-react` por grupo).
