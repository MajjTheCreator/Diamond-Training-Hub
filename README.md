# Diamond Training Hub

Este projeto é uma aplicação web estática (HTML/CSS/JS) pronta para ser hospedada em produção em serviços como Vercel, Netlify ou GitHub Pages.

## Estrutura do Projeto

O projeto foi reorganizado para que as rotas funcionem perfeitamente em ambientes estáticos:

- `/` -> Redireciona para o Dashboard (`/dashboard/`).
- `/dashboard/` -> Painel principal da aplicação.
- `/sales-scripts/` -> Módulo de scripts de vendas.
- `/lead-rescuer/` -> Módulo resgatador de leads.
- `/anti-no-guide/` -> Módulo guia anti-não.
- `/magnetic-audios/` -> Módulo de roteiro de áudios magnéticos.
- `/assets/` -> Arquivos estáticos (CSS, JS, Imagens, etc).
- `/components/` -> Componentes HTML reaproveitáveis (como `sidebar` e `header`).

## Como testar localmente

Basta usar qualquer servidor HTTP local na raiz do projeto. Por exemplo, com Node.js:
\`\`\`bash
npx serve .
\`\`\`
Ou com Python:
\`\`\`bash
python3 -m http.server 3000
\`\`\`
Em seguida, acesse \`http://localhost:3000\` no seu navegador.

## Como hospedar em Produção (Deploy)

O projeto é 100% estático. Não há necessidade de build (como npm run build) e nem de um servidor backend. 

### Opção 1: Vercel (Recomendado)
1. Crie uma conta na [Vercel](https://vercel.com/).
2. Conecte o repositório deste projeto ou arraste a pasta para a interface da Vercel.
3. Não é necessário configurar comandos de "Build Command" ou "Output Directory" (deixe os valores padrão).
4. O arquivo \`vercel.json\` já está configurado na raiz para otimizar as URLs limpas (acessando pastas como rotas) e cabeçalhos de segurança básicos.
5. Clique em **Deploy**.

### Opção 2: Netlify
1. Crie uma conta na [Netlify](https://netlify.com/).
2. Conecte o repositório ou arraste a pasta para "Deploy manually".
3. "Build command": deixe em branco.
4. "Publish directory": defina como \`.\` (diretório raiz) ou deixe o padrão se ele puxar tudo automaticamente.
5. Clique em **Deploy**.

### Opção 3: GitHub Pages
1. Suba este projeto para um repositório no GitHub.
2. Vá em **Settings** > **Pages**.
3. Em "Source", selecione a branch principal (ex: \`main\`) e a pasta raiz (\`/(root)\`).
4. Salve. O GitHub vai fornecer uma URL pública para acessar a aplicação.

## Dependências
O projeto utiliza Vanilla JavaScript, HTML5 semântico e CSS tradicional (Tailwind/Legacy via classes compiladas na pasta assets). Não é necessário rodar o Node.js em produção, tudo funciona apenas no navegador de forma estática.
