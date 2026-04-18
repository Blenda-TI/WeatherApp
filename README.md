# 🌤️ WeatherNow — Front-end 

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Light_Glassmorphism-1572B6?style=for-the-badge&logo=css3)

O **WeatherNow** é uma plataforma moderna de consulta meteorológica que combina uma interface sofisticada com uma arquitetura de software robusta. Desenvolvido para a disciplina de **Programação e Design para Web II** na FAETERJ-BM, o projeto foca em performance, UX e separação de responsabilidades.


## 🏗️ Arquitetura Desacoplada
Este repositório contém exclusivamente o **Front-end** da aplicação. Seguindo as melhores práticas de mercado, o sistema não possui conexão direta com bancos de dados, delegando toda a lógica de negócio para uma API externa.

- **API Pública:** [weather-api-production-aff5.up.railway.app](https://weather-api-production-aff5.up.railway.app/api/weather)
- **Hospedagem API:** Railway
- **Banco de Dados:** PostgreSQL (Neon DB)

## ✨ Funcionalidades
- **Busca Global:** Pesquisa de cidades cadastradas com tratamento de texto (Case Insensitive).
- **Páginas Dinâmicas:** Uso de `App Router` para rotas de detalhes específicas por cidade (`/cidade/[name]`).
- **Tratamento de Erros:** Feedback visual claro para cidades não encontradas ou falhas de conexão.
- **Responsividade:** Interface adaptada para dispositivos móveis e desktops.

## 🛠️ Tecnologias
- **Framework:** Next.js 14 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** CSS Modules / Global CSS

## 🚀 Como Executar


1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/Blenda-TI/WeatherApp.git](https://github.com/Blenda-TI/WeatherApp.git)
   cd WeatherApp


2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acesse:** `http://localhost:3000`

## 🚀 Deploy

Acesse o projeto online:  
🔗 **[https://weather-faeterj.vercel.app/](https://weather-faeterj.vercel.app/)**

---
**Desenvolvido por Blenda Moreira** *Faculdade de Educação Tecnológica do Estado do Rio de Janeiro (FAETERJ-BM)*
