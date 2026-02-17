# Diretório de Telefones UFCA

Uma aplicação full-stack que exibe números de telefones da UFCA (Universidade Federal do Cariri) com suporte a paginação. O projeto consiste em uma API backend TypeScript e uma interface frontend moderna.
<img width="1332" height="639" alt="preview" src="https://github.com/user-attachments/assets/43f936a8-2338-418e-a44f-5228117af95a" />

## 📋 Estrutura do Projeto

```
Project-API/
├── backend/          # Servidor API Express.js
│   ├── src/
│   │   ├── app.ts
│   │   ├── server.ts
│   │   ├── routes.ts
│   │   └── controllers/
│   │       └── phones-controller.ts
│   ├── package.json
│   └── tsconfig.json
└── frontend/         # Frontend Vite + TypeScript
    ├── src/
    │   ├── main.ts
    │   ├── style.css
    │   ├── services/
    │   │   └── api.ts
    │   ├── types/
    │   │   ├── phone-type.ts
    │   │   └── phoneResponse-type.ts
    │   └── utils/
    │       └── copy-number.ts
    ├── index.html
    ├── package.json
    └── tsconfig.json
```

## 🚀 Primeiros Passos

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Configuração do Backend

1. Navegue até o diretório do backend:

```bash
cd backend
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm run start:dev
```

A API será executada em `http://localhost:3333`

**Scripts Disponíveis:**

- `npm run start:dev` - Execute com tsx
- `npm run start:watch` - Execute com monitoramento de arquivos
- `npm run dist` - Crie a distribuição
- `npm run start:dist` - Crie e execute a distribuição

### Configuração do Frontend

1. Navegue até o diretório do frontend:

```bash
cd frontend
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O frontend será executado em `http://localhost:5173`

**Scripts Disponíveis:**

- `npm run dev` - Inicie o servidor de desenvolvimento
- `npm run build` - Crie para produção
- `npm run preview` - Visualize a compilação de produção

## 📡 Endpoints da API

### Obter Telefones

- **URL:** `/api/telefones`
- **Método:** GET
- **Parâmetros de Query:**
  - `page` (opcional, padrão: 1) - Número da página
  - `limit` (opcional, padrão: 20) - Itens por página

**Resposta:**

```json
{
  "page": 1,
  "limit": 20,
  "total": 150,
  "totalPages": 8,
  "data": [
    {
      "id_unidade_localizacao": 1,
      "unidade_localizacao": "Reitoria",
      "id_setor": 5,
      "setor": "Administrativo",
      "numero": "3102-3905"
    }
  ]
}
```

## ✨ Funcionalidades

- **Diretório de Telefones:** Navegue pelos números de telefone da UFCA com informações de localização e setor
- **Paginação:** Navegue entre páginas de números de telefone (20 itens por página)
- **Copiar para a Área de Transferência:** Clique para copiar números de telefone

## 🛠️ Stack Tecnológico

**Backend:**

- Express.js
- TypeScript
- Axios
- CORS
- tsx (executador TypeScript)

**Frontend:**

- Vite
- TypeScript
- Axios
