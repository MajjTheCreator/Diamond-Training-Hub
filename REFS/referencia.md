# Design System — Valencia Diamond Imóveis
> Documento de referência visual para desenvolvimento da aplicação web.
> Baseado na identidade de marca extraída dos materiais oficiais da empresa.

---

## 1. Identidade da Marca

**Nome:** Valencia Diamond Imóveis  
**Segmento:** Imobiliário premium / alto padrão  
**Personalidade:** Sofisticada, confiável, moderna, exclusiva  
**Mood geral:** Luxo sóbrio com tecnologia — como um diamante: preciso, brilhante, duradouro

---

## 2. Paleta de Cores

### Cores Primárias

| Nome           | Hex       | Uso principal                                      |
|----------------|-----------|----------------------------------------------------|
| Black Velvet   | `#050810` | Fundo principal de páginas                         |
| Midnight Blue  | `#0A0F1E` | Fundo alternativo, headers, footers                |
| Deep Navy      | `#0D1B3E` | Fundo de cards, painéis, seções secundárias        |

### Cores de Destaque (Brand Blue)

| Nome           | Hex       | Uso principal                                      |
|----------------|-----------|----------------------------------------------------|
| Diamond Cyan   | `#00BFFF` | Cor principal do logo, CTAs primários, ícones      |
| Electric Blue  | `#1BE0FF` | Hover states, glow effects, destaques              |
| Royal Blue     | `#1A4FD6` | Gradiente do logo (base), botões secundários       |
| Deep Royal     | `#0A35B5` | Variante escura de botões, bordas ativas           |

### Cores Neutras

| Nome           | Hex       | Uso principal                                      |
|----------------|-----------|----------------------------------------------------|
| White Pure     | `#FFFFFF` | Títulos principais, texto de alta hierarquia       |
| Silver Gray    | `#A0A8B8` | Subtítulos, textos secundários, labels             |
| Steel          | `#6B7385` | Textos terciários, placeholders, metadados         |
| Ghost          | `#1E2A40` | Bordas sutis, divisores, separadores               |

### Gradientes

```css
/* Gradiente principal do logo e CTAs */
--gradient-brand: linear-gradient(135deg, #00BFFF 0%, #1A4FD6 100%);

/* Gradiente de fundo para hero sections */
--gradient-bg-hero: radial-gradient(ellipse at 60% 40%, #0D1B3E 0%, #050810 70%);

/* Gradiente de fundo padrão */
--gradient-bg-page: linear-gradient(180deg, #0A0F1E 0%, #050810 100%);

/* Gradiente sutil para cards */
--gradient-card: linear-gradient(145deg, #0D1A35 0%, #091230 100%);

/* Gradiente de texto (para títulos especiais) */
--gradient-text: linear-gradient(135deg, #00BFFF 0%, #42A5F5 50%, #1A4FD6 100%);
```

---

## 3. Tipografia

### Famílias Tipográficas

| Papel            | Família             | Alternativa Google Fonts | Uso                              |
|------------------|---------------------|--------------------------|----------------------------------|
| Display / Logo   | Montserrat ExtraBold| `Montserrat` weight 800  | Nome da marca, títulos hero      |
| Heading          | Montserrat Bold     | `Montserrat` weight 700  | Títulos de seção (H1, H2)        |
| Body             | Montserrat Regular  | `Montserrat` weight 400  | Texto corrido, parágrafos        |
| Subheading       | Montserrat Light    | `Montserrat` weight 300  | Subtítulos, labels, taglines     |
| Accent / Script  | Great Vibes         | `Great Vibes`            | Títulos especiais, campanhas     |

```html
<!-- Importação recomendada (Google Fonts) -->
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;800&family=Great+Vibes&display=swap" rel="stylesheet">
```

### Escala Tipográfica

```css
--text-xs:    0.75rem;   /* 12px — metadados, badges */
--text-sm:    0.875rem;  /* 14px — labels, captions */
--text-base:  1rem;      /* 16px — corpo de texto */
--text-lg:    1.125rem;  /* 18px — texto de destaque */
--text-xl:    1.25rem;   /* 20px — subtítulos menores */
--text-2xl:   1.5rem;    /* 24px — subtítulos */
--text-3xl:   1.875rem;  /* 30px — títulos de seção */
--text-4xl:   2.25rem;   /* 36px — títulos grandes */
--text-5xl:   3rem;      /* 48px — hero titles */
--text-6xl:   3.75rem;   /* 60px — display hero */
```

### Regras de Texto

- **Caixa alta obrigatória** para nome da marca (VALENCIA) e subtítulos institucionais
- **Letter-spacing generoso** em textos em caixa alta: `0.2em` a `0.3em`
- **Letter-spacing normal** em subtítulos light: `0.1em`
- Texto corrido sempre em peso **400 (regular)**, line-height `1.6`
- Títulos hero em peso **800**, line-height `1.1`

---

## 4. Efeitos Visuais

### Glow (Efeito Neon Azul)

```css
/* Glow sutil — para ícones e bordas */
--glow-sm: 0 0 8px rgba(0, 191, 255, 0.3);

/* Glow médio — para botões ativos e CTAs */
--glow-md: 0 0 20px rgba(0, 191, 255, 0.4), 0 0 40px rgba(26, 79, 214, 0.2);

/* Glow intenso — para elementos hero e logo */
--glow-lg: 0 0 30px rgba(0, 191, 255, 0.5), 0 0 60px rgba(26, 79, 214, 0.3);

/* Glow de texto */
--glow-text: 0 0 20px rgba(0, 191, 255, 0.6);
```

### Backdrop / Glassmorphism

```css
/* Cards com efeito vidro */
backdrop-filter: blur(12px);
background: rgba(13, 27, 62, 0.6);
border: 1px solid rgba(0, 191, 255, 0.15);
```

### Vinheta de Fundo

```css
/* Escurecimento sutil nas bordas das páginas */
background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%);
```

---

## 5. Componentes de UI

### Botões

```css
/* Botão Primário (CTA principal) */
.btn-primary {
  background: linear-gradient(135deg, #00BFFF, #1A4FD6);
  color: #FFFFFF;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 14px 32px;
  border-radius: 4px;
  border: none;
  box-shadow: 0 0 20px rgba(0, 191, 255, 0.3);
  transition: all 0.3s ease;
}
.btn-primary:hover {
  box-shadow: 0 0 30px rgba(0, 191, 255, 0.5);
  transform: translateY(-2px);
}

/* Botão Secundário (outline) */
.btn-secondary {
  background: transparent;
  color: #00BFFF;
  border: 1px solid rgba(0, 191, 255, 0.5);
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 13px 31px;
  border-radius: 4px;
  transition: all 0.3s ease;
}
.btn-secondary:hover {
  border-color: #00BFFF;
  box-shadow: 0 0 15px rgba(0, 191, 255, 0.3);
  background: rgba(0, 191, 255, 0.05);
}
```

### Cards de Imóveis

```css
.card-imovel {
  background: linear-gradient(145deg, #0D1A35, #091230);
  border: 1px solid rgba(0, 191, 255, 0.12);
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
}
.card-imovel:hover {
  border-color: rgba(0, 191, 255, 0.35);
  box-shadow: 0 8px 32px rgba(0, 191, 255, 0.15);
  transform: translateY(-4px);
}
```

### Inputs e Formulários

```css
.input-field {
  background: rgba(13, 27, 62, 0.8);
  border: 1px solid rgba(0, 191, 255, 0.2);
  border-radius: 4px;
  color: #FFFFFF;
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  padding: 12px 16px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.input-field:focus {
  outline: none;
  border-color: #00BFFF;
  box-shadow: 0 0 0 3px rgba(0, 191, 255, 0.1);
}
.input-field::placeholder {
  color: #6B7385;
}
```

### Divisores

```css
.divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0, 191, 255, 0.3), transparent);
  border: none;
  margin: 48px 0;
}
```

---

## 6. Ícones e Elementos Gráficos

- **Estilo de ícones:** Outline (linhas), monocromáticos, peso de linha uniforme
- **Cor padrão dos ícones:** `#A0A8B8` (neutro) ou `#00BFFF` (destaque)
- **Tamanhos padrão:** 16px, 20px, 24px, 32px, 48px
- **Biblioteca recomendada:** Lucide Icons ou Phosphor Icons
- **Elemento decorativo da marca:** Estrela de 4 pontas (diamante) — usar como bullet, separador ou marca d'água
- **Ângulo de gradiente do logo:** 135° (diagonal da esquerda-topo para direita-base)

---

## 7. Espaçamento e Layout

### Sistema de Espaçamento (base 4px)

```css
--space-1:   4px;
--space-2:   8px;
--space-3:   12px;
--space-4:   16px;
--space-5:   20px;
--space-6:   24px;
--space-8:   32px;
--space-10:  40px;
--space-12:  48px;
--space-16:  64px;
--space-20:  80px;
--space-24:  96px;
--space-32:  128px;
```

### Breakpoints

```css
--bp-sm:  640px;   /* Mobile landscape */
--bp-md:  768px;   /* Tablet */
--bp-lg:  1024px;  /* Desktop pequeno */
--bp-xl:  1280px;  /* Desktop */
--bp-2xl: 1536px;  /* Desktop grande */
```

### Container

```css
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}
```

---

## 8. Animações e Transições

```css
/* Transições padrão */
--transition-fast:   150ms ease;
--transition-base:   300ms ease;
--transition-slow:   500ms ease;
--transition-brand:  400ms cubic-bezier(0.4, 0, 0.2, 1);

/* Animação de entrada (fade + slide up) */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Animação de pulso de glow */
@keyframes glowPulse {
  0%, 100% { box-shadow: 0 0 20px rgba(0, 191, 255, 0.3); }
  50%       { box-shadow: 0 0 40px rgba(0, 191, 255, 0.6); }
}
```

### Diretrizes de Animação

- Animações de entrada: sempre `fadeInUp` com `stagger` entre elementos (50–100ms)
- Hover em cards e botões: `translateY(-2px a -4px)` + intensificação do glow
- Transições de página: fade suave, sem slides laterais
- **Evitar:** animações contínuas sem pausa, rotações, efeitos de partícula excessivos
- Respeitar `prefers-reduced-motion` para acessibilidade

---

## 9. Tokens CSS — Variáveis Globais

```css
:root {
  /* Cores de fundo */
  --color-bg-primary:    #050810;
  --color-bg-secondary:  #0A0F1E;
  --color-bg-tertiary:   #0D1B3E;
  --color-bg-card:       #091230;

  /* Cores da marca */
  --color-brand-cyan:    #00BFFF;
  --color-brand-light:   #1BE0FF;
  --color-brand-blue:    #1A4FD6;
  --color-brand-dark:    #0A35B5;

  /* Cores de texto */
  --color-text-primary:  #FFFFFF;
  --color-text-secondary:#A0A8B8;
  --color-text-muted:    #6B7385;

  /* Bordas */
  --color-border:        rgba(0, 191, 255, 0.12);
  --color-border-active: rgba(0, 191, 255, 0.4);

  /* Gradientes */
  --gradient-brand:      linear-gradient(135deg, #00BFFF 0%, #1A4FD6 100%);
  --gradient-bg:         radial-gradient(ellipse at 60% 30%, #0D1B3E 0%, #050810 70%);
  --gradient-card:       linear-gradient(145deg, #0D1A35 0%, #091230 100%);

  /* Sombras/Glow */
  --glow-sm:   0 0 8px  rgba(0, 191, 255, 0.3);
  --glow-md:   0 0 20px rgba(0, 191, 255, 0.4), 0 0 40px rgba(26, 79, 214, 0.2);
  --glow-lg:   0 0 30px rgba(0, 191, 255, 0.5), 0 0 60px rgba(26, 79, 214, 0.3);

  /* Border radius */
  --radius-sm:  4px;
  --radius-md:  8px;
  --radius-lg:  16px;
  --radius-full: 9999px;

  /* Transições */
  --transition: 300ms ease;
}
```

---

## 10. Tom e Voz (para copywriting)

- **Direto e premium:** sem excessos de adjetivos, confiança sem arrogância
- **Linguagem:** Português brasileiro formal-moderno
- **Títulos:** curtos, impactantes, em caixa alta ou sentença
- **Taglines:** poéticas e aspiracionais (ex.: "Seu novo endereço começa aqui")
- **CTAs:** verbos de ação claros — "Ver imóveis", "Falar com consultor", "Agendar visita"
- **Evitar:** jargões técnicos, superlativos genéricos ("o melhor", "o maior")

---

*Documento gerado com base na análise visual da marca Valencia Diamond Imóveis.*  
*Versão 1.0 — Junho 2026*
