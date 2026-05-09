<div align="center">
  <img src="https://ui-avatars.com/api/?name=Imovel+Post&background=2563eb&color=fff&size=128&rounded=true" alt="ImóvelPost AI Logo" />

  # 🏠✨ ImóvelPost AI

  **O MVP inteligente que transforma links de anúncios de imóveis em conteúdos virais para suas redes sociais.**
  
  [![React](https://img.shields.io/badge/React-19-blue.svg?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![Node.js](https://img.shields.io/badge/Node.js-Backend-green.svg?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
  [![Playwright](https://img.shields.io/badge/Playwright-Scraping-red.svg?style=for-the-badge&logo=playwright)](https://playwright.dev/)
  [![Groq](https://img.shields.io/badge/Groq-AI_Llama_3-orange.svg?style=for-the-badge)](https://groq.com/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC.svg?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

</div>

---

## 💡 Sobre o Projeto

O mercado imobiliário é rápido e os corretores perdem horas tentando montar posts atrativos no Instagram, WhatsApp e Facebook.

O **ImóvelPost AI** automatiza tudo isso:
1. Você envia o link de uma casa (ZAP, OLX, imobiliária, etc.).
2. Nosso **Web Scraper** em background lê os dados do imóvel.
3. A **Inteligência Artificial (Llama3)** estrutura os dados e cria uma *Copy* persuasiva.
4. O gerador pega suas cores, sua marca e o descritivo do imóvel gerando uma **Arte Moderna em alta qualidade**.

Tudo em menos de 15 segundos!

---

## 🛠️ Arquitetura e Tecnologias

O projeto é dividido em um monorepo contendo duas camadas que se comunicam via REST API:

### Frontend
- **React.js + Vite**: Para alta reatividade.
- **Tailwind CSS**: Estilização moderna e utilitária.
- **Lucide Icons**: Pacote de ícones minimalistas.

### Backend
- **Node.js + Express**: Roteamento da API rápida e robusta.
- **Playwright**: Utilizado tanto para extrair os dados na web (Scraping de `innerText`/`<img>`), quanto para abrir arquivos `.html` invisíveis e os transformar nas artes (`page.screenshot()`).
- **Groq SDK**: Integração com LLMs extremamente potentes para ler o conteúdo orgânico e criar os textos.

---

## 🚀 Como Rodar Localmente

Siga o passo a passo abaixo para rodar a aplicação em seu ambiente.

### 1. Preparando o Backend
Abra o seu terminal, navegue até a pasta do backend e instale as dependências:
```bash
cd backend
npm install
```

Antes de rodar, renomeie (ou crie) o arquivo `.env` na raiz da pasta `backend` adicionando a sua chave (API Key) do console do Groq:
```env
PORT=3001
GROQ_API_KEY=sua_chave_groq_aqui
```

Inicie o servidor (ele rodará na porta 3001):
```bash
npm run dev
# ou
node server.js
```

### 2. Preparando o Frontend
Em um novo terminal, navegue até a pasta frontend:
```bash
cd frontend
npm install
```

Inicie o framework Vite em modo dev:
```bash
npm run dev
```

Pronto! Acesse [http://localhost:5173/](http://localhost:5173/) e comece a turbinar suas vendas imobiliárias.

---

## 🧠 Como Funciona o Fluxo Principal

1. `POST /api/scrape`: Um bot Chromium headless acessa o site destino esperando carregar o DOM. Ele recolhe a string completa da tela e manda de volta ao servidor.
2. O servidor injeta este montante de texto em um Prompt pro LLM Llama3 (via API Groq), que devolve como output um formatado **JSON**. 
3. `POST /api/generate-copy`: O servidor recebe o gosto do corretor (Tom: Descontraído/Luxo/Profissional | Formato: Story/Feed) e gera a copy perfeita.
4. `POST /api/generate-image`: Montamos um layout visual em HTML + CSS via JavaScript unindo o Logo do Corretor, Cores, Preço e Fotos. O Playwright assume novamente, abre esse modelo de forma fantasma tirando um "Print" full size (1080x1080) e retornando o `Base64` final pro usuário baixar.

---

## 👨‍💻 Funcionalidades Presentes neste MVP
- [x] Web Scraping Dinâmico Independente de Layouts em Sites (Zero Selectors CSS Quebradiços).
- [x] Parsing Inteligente de Texto (JSON).
- [x] Gerador Criador de Scripts (Headlines, Bullets e Hashtags Estratégicas).
- [x] Geração de layouts fotográficos (Formatos Feed, Carrossel Inicial e UI do preview).
- [x] Armazenamento Local (`localStorage`) para paleta de cores e o Branding da corretora.
- [x] Botão de Compartilhamento Dinâmico para WhatsApp Web utilizando Intent link.

<br/>
<div align="center">
  Feito com 💙 para inovar no mercado imobiliário!
</div>
