# 💅 Sistema Clínica Estética Débora Alves

Sistema web de agendamento desenvolvido em **Laravel 12** para gerenciar clientes e procedimentos da Clínica Estética Débora Alves.

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|---|---|---|
| PHP | ^8.2 | Linguagem principal |
| Laravel | ^12.0 | Framework back-end |
| MYSQL | — | Banco de dados relacional |
| Tailwind CSS | ^4.0 | Estilização |
| Vite | ^7.0 | Bundler de assets |

---

## ✅ Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **PHP 8.2+** com as extensões: `pdo_sqlite`, `mbstring`, `openssl`, `tokenizer`, `xml`
- **Composer** — [getcomposer.org](https://getcomposer.org)
- **Node.js 18+** e **npm** — [nodejs.org](https://nodejs.org)

---

## 🚀 Como Rodar o Projeto

### 1. Clone o repositório

```bash
git clone https://github.com/Renato-Couto-TI/Sistema_Clinica_Estetica_Debora_Alves.git
cd Sistema_Clinica_Estetica_Debora_Alves
```

### 2. Instale as dependências PHP

```bash
composer install
```

### 3. Configure o arquivo de ambiente

```bash
cp .env.example .env
php artisan key:generate
```

> O projeto usa **SQLite** por padrão. Nenhuma configuração adicional de banco de dados é necessária.

### 4. Crie o banco de dados e rode as migrations

```bash
php artisan migrate
```

### 5. Popule o banco com o usuário padrão (Seeder)

```bash
php artisan db:seed
```

Isso criará o seguinte usuário de acesso:

| Campo | Valor |
|---|---|
| Usuário | `cliente@clinica.com` |
| Senha | `senha123` |

### 6. Instale as dependências Node.js

```bash
npm install
```

### 7. Inicie o servidor de desenvolvimento

Rode todos os serviços de uma vez com o comando:

```bash
composer dev
```

Esse comando inicia em paralelo:
- `php artisan serve` → Servidor PHP em `http://localhost:8000`
- `npm run dev` → Vite para compilar os assets com hot-reload
- `php artisan queue:listen` → Processador de filas
- `php artisan pail` → Monitor de logs

Ou, se preferir iniciar separadamente:

```bash
# Terminal 1 - Servidor PHP
php artisan serve

# Terminal 2 - Assets (Tailwind + Vite)
npm run dev
```

Acesse em: **`http://localhost:8000`**

---

## 🗂️ Estrutura do Projeto

```
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Cliente/Auth/AuthController.php  # Login, Logout
│   │   └── Requests/
│   │       └── LoginRequest.php                 # Validação do formulário
│   └── Models/
│       └── Cliente/Cliente.php                  # Model de autenticação
├── database/
│   ├── migrations/                              # Estrutura das tabelas
│   ├── seeders/DatabaseSeeder.php               # Dados iniciais
│   └── database.sqlite                          # Banco de dados SQLite
├── resources/
│   └── views/
│       └── cliente/
│           ├── welcome.blade.php                # Dashboard principal
│           └── auth/login.blade.php             # Tela de login
└── routes/
    └── web.php                                  # Rotas da aplicação
```

---

## 🔒 Rotas e Autenticação

| Rota | Método | Middleware | Descrição |
|---|---|---|---|
| `/` | GET | `auth` | Dashboard (requer login) |
| `/login` | GET | `guest` | Tela de login |
| `/loginSubmit` | POST | `guest` | Processa o login |
| `/logout` | POST | `auth` | Encerra a sessão |

A autenticação usa o **guard nativo do Laravel** configurado com o model `Cliente`, que armazena os dados na tabela `cliente` do banco SQLite.

---

## 🧪 Rodando os Testes

```bash
composer test
```

---

## 📦 Build para Produção

```bash
npm run build
```

---

## 📄 Licença

Este projeto foi desenvolvido como trabalho acadêmico para a disciplina de Extensão III.
