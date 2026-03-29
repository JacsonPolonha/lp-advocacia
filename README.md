# Dr. Rafael Monteiro — Landing Page de Advocacia

Landing page institucional para escritório de advocacia especializado. Desenvolvida com foco em performance, acessibilidade e SEO, utilizando exclusivamente HTML5, CSS3 e JavaScript puro — sem frameworks ou bibliotecas externas.

---

## Estrutura do projeto

```
advocacia/
├── index.html
├── css/
│   ├── style.css       # Base mobile-first (reset, variáveis, componentes)
│   ├── tablet.css      # Breakpoint ≥ 768px
│   └── desktop.css     # Breakpoints ≥ 1024px e ≥ 1280px
├── js/
│   └── main.js         # Interatividade: menu, scroll reveal, header
└── README.md
```

---

## Tecnologias

| Camada      | Tecnologia                   |
|-------------|------------------------------|
| Marcação    | HTML5 semântico              |
| Estilo      | CSS3 puro (sem frameworks)   |
| Script      | JavaScript ES6+ vanilla      |
| Fontes      | Georgia / Trebuchet MS (sistema) |
| Dependências externas | Nenhuma          |

---

## Funcionalidades

- **Mobile first** — layout pensado para telas pequenas e expandido progressivamente
- **Scroll reveal** — elementos entram com animação suave (`fade + slide`) ao entrar na viewport, via `IntersectionObserver`
- **Stagger sequencial** — cards de áreas, depoimentos e estatísticas animam com delay escalonado
- **Menu hamburger** — menu fullscreen para mobile com animação de abertura/fechamento e bloqueio de scroll do body
- **Header compacto** — header encolhe após 60px de scroll
- **Botão WhatsApp** — fixo no canto inferior direito
- **Formulário de contato** — campos validados com atributos HTML nativos

---

## SEO e acessibilidade

### Tags semânticas utilizadas

```
<header>, <nav>, <main>, <section>, <article>,
<aside>, <footer>, <address>, <blockquote>, <figure>
```

### Atributos de acessibilidade

- `aria-label` em todos os elementos de navegação e botões
- `aria-labelledby` vinculando seções aos seus títulos
- `aria-expanded` no botão hamburger (atualizado via JS)
- `aria-hidden="true"` em elementos decorativos (SVG, emojis)
- `focusable="false"` em SVGs decorativos
- `role="list"` / `role="listitem"` em grids de cards
- `alt` descritivo para imagens (placeholder preparado para substituição)

### Meta tags

```html
<meta name="description" content="..." />
<meta name="keywords" content="..." />
<meta name="author" content="..." />
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:type" content="website" />
```

---

## Breakpoints (CSS)

| Arquivo        | Breakpoint         | Comportamento                                      |
|----------------|--------------------|----------------------------------------------------|
| `style.css`    | base (< 768px)     | 1 coluna, menu hamburger, padding compacto         |
| `tablet.css`   | ≥ 768px            | Nav visível, grids 2 colunas, padding ampliado     |
| `desktop.css`  | ≥ 1024px           | Áreas em 3 colunas, steps em grid 2×2             |
| `desktop.css`  | ≥ 1280px           | `max-width: 1200px` centralizado, espaçamentos maiores |

---

## Seções da página

| Seção         | ID              | Descrição                                         |
|---------------|-----------------|---------------------------------------------------|
| Hero          | —               | Headline principal, CTA e elementos decorativos   |
| Sobre         | `#sobre`        | Foto do advogado, biografia e estatísticas        |
| Áreas         | `#areas`        | 6 especialidades em grid com hover animado        |
| Processo      | `#processo`     | 4 etapas de trabalho com linha do tempo           |
| Depoimentos   | `#depoimentos`  | 4 cards com avaliações de clientes                |
| Contato       | `#contato`      | Dados do escritório e formulário de contato       |

---

## Paleta de cores

| Variável CSS   | Hex       | Uso                                   |
|----------------|-----------|---------------------------------------|
| `--navy`       | `#0d1b2a` | Background principal                  |
| `--ink`        | `#1a2d42` | Background de seções alternadas       |
| `--gold`       | `#c9a84c` | Cor de destaque (CTAs, ícones, bordas)|
| `--gold-l`     | `#e8cb7a` | Hover de botões dourados              |
| `--cream`      | `#f5f0e8` | Texto principal                       |
| `--muted`      | `#8a9bb0` | Texto secundário / placeholders       |
| `--white`      | `#ffffff` | Títulos em destaque                   |

---

## Como usar

### 1. Clone ou baixe os arquivos

```bash
git clone https://github.com/seu-usuario/advocacia-landing.git
cd advocacia-landing
```

### 2. Abra diretamente no navegador

Não requer servidor ou build. Basta abrir o `index.html`:

```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows
start index.html
```

### 3. Para desenvolvimento local com live reload (opcional)

```bash
# Com Node.js instalado
npx serve .

# Ou com Python
python -m http.server 8000
```

---

## Personalização

### Trocar foto do advogado

No `index.html`, localize o comentário e substitua o placeholder pelo `<img>`:

```html
<!-- Substituir por: -->
<img src="imagens/foto-dr-rafael.jpg" alt="Dr. Rafael Monteiro, advogado especializado em São Paulo" />
```

### Alterar dados de contato

Todos os dados ficam na seção `#contato` do `index.html`:

```html
<a href="tel:+5511XXXXXXXXX">(11) XXXXX-XXXX</a>
<a href="mailto:contato@seudominio.adv.br">contato@seudominio.adv.br</a>
<a href="https://wa.me/55119XXXXXXXX" ...>WhatsApp</a>
```

### Alterar cores globais

Todas as cores são variáveis CSS no topo de `style.css`:

```css
:root {
  --navy:   #0d1b2a;
  --gold:   #c9a84c;
  --cream:  #f5f0e8;
  /* ... */
}
```

### Conectar o formulário a um backend

O `<form>` está preparado com `method="post"`. Basta apontar o `action`:

```html
<form action="https://seu-backend.com/contato" method="post">
```

Ou integrar a um serviço como [Formspree](https://formspree.io), [Web3Forms](https://web3forms.com) ou similar.

---

## Performance

- Zero dependências externas (sem jQuery, Bootstrap, Google Fonts)
- Fontes do sistema (`Georgia`, `Trebuchet MS`) — sem requisições de rede para tipografia
- JavaScript carregado no final do `<body>` — sem bloqueio de renderização
- SVGs inline para elementos decorativos — sem requisições adicionais
- `IntersectionObserver` com `unobserve` após animação — sem listeners acumulados
- Scroll listener com `{ passive: true }` — sem bloqueio do thread principal

---

## Licença

Projeto de portfólio — livre para uso e adaptação.

---

> Desenvolvido como landing page de demonstração para portfólio de desenvolvimento web.
