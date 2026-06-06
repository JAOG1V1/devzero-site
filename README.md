# DevZero — Site Institucional

Site moderno, responsivo e futurista para a marca **DevZero**.
> *Tecnologia. Inteligência. Soluções.*

Construído com **HTML5 + CSS3 + JavaScript puro** (sem dependências, sem build).

---

## 📁 Estrutura

```text
workspace/
├── index.html        # Página única com todas as seções
├── css/
│   └── style.css     # Estilos (tema escuro, neon azul/ciano, responsivo)
├── js/
│   └── script.js     # Animações, menu mobile, fundo de partículas, WhatsApp
├── assets/
│   ├── logo.svg      # Logo horizontal
│   └── favicon.svg   # Ícone do navegador
└── README.md
```

## 🚀 Como ver o site

É um site estático — basta abrir o arquivo `index.html` no navegador.

Para um servidor local (recomendado, evita bloqueios de algumas funções):

```bash
# Python
python -m http.server 8000

# ou Node
npx serve
```

Depois acesse `http://localhost:8000`.

## ⚙️ Contatos (já configurados)

Os contatos oficiais já estão no projeto. Para alterá-los, edite o bloco **CONFIG** no topo de `js/script.js`:

```js
const CONFIG = {
  whatsappNumber: "5544997652368", // WhatsApp oficial: +55 44 99765-2368
  whatsappMessage: "Olá! Vim pelo site da DevZero e gostaria de solicitar um orçamento.",
  instagram: "https://instagram.com/devzero.oficial",
  github: "https://github.com/JAOG1V1"
};
```

Todos os botões de WhatsApp do site são preenchidos automaticamente a partir daí.
Os links de **Instagram** e **GitHub** também aparecem na seção Contato, na seção Projetos e no rodapé.

## 🧩 Seções

1. Início / Hero (chamada principal + CTAs)
2. Sobre a DevZero
3. Serviços (9 cards)
4. Para quem é
5. Serviços com apoio de IA
6. Como Funciona (4 passos)
7. Tecnologias / Ferramentas
8. Diferenciais
9. Projetos / GitHub (botão "Ver GitHub")
10. Em breve
11. Contato (WhatsApp, Instagram, GitHub)
12. Rodapé

## ✨ Recursos

- Totalmente responsivo (celular, tablet, desktop)
- Fundo animado de partículas interativo (canvas)
- Animações suaves de entrada (reveal on scroll)
- Menu mobile, header dinâmico, botão flutuante de WhatsApp
- SEO básico (meta tags, Open Graph, dados estruturados JSON-LD)
- Acessibilidade: respeita `prefers-reduced-motion`, usa ARIA labels
- Código comentado e pronto para expansão

## 🎨 Personalização rápida

As cores ficam em variáveis CSS no topo de `css/style.css` (`:root`):

```css
--cyan: #22d3ee;   /* ciano neon */
--blue: #3b82f6;   /* azul */
--bg:   #04070f;   /* fundo escuro */
```

Altere uma vez e o site inteiro acompanha.

---

© DevZero. Todos os direitos reservados.
