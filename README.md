# Biblioteca App

## Sobre o Projeto

Biblioteca App é uma aplicação desenvolvida para gerenciar o cadastro de livros e empretimos de uma biblioteca. O sistema permite cadastrar, listar, editar e excluir livros por meio de uma interface mobile desenvolvida em React Native, integrada a uma API própria desenvolvida com Node.js e Express.

Os dados são armazenados em um banco de dados MongoDB, permitindo a persistência das informações cadastradas.

## Tecnologias Utilizadas

### Frontend

* React Native
* Expo
* Axios
* React Navigation


## Funcionalidades

* Cadastro de livros
* Listagem de livros cadastrados
* Atualização de informações dos livros
* Exclusão de livros
* Controle de status do livro (Disponível ou Emprestado)

## Estrutura do Projeto

### Frontend

```bash
src/
├── screens/
│   ├── CadastroLivroScreen.js
│   ├── ListaLivrosScreen.js
│   └── EditarLivroScreen.js
│
├── services/
│   └── api.js
│
App.js
```

## Instalação do Frontend

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npx expo start
```

---

## Instalação do Backend

Instação das dependências:

```bash
npm install
```

Precisa criar um arquivo `.env`:

```env
MONGO_URI=sua_string_de_conexao_mongodb
PORT=3000
```

Execute o servidor:

```bash
npm run dev
```

## Endpoints da API

### Listar livros

```http
GET /api/livros
```

### Buscar livro por ID

```http
GET /api/livros/:id
```

### Buscar livro por título

```http
GET /api/livros/nome/:titulo
```

### Cadastrar livro

```http
POST /api/livros
```

### Atualizar livro

```http
PUT /api/livros/:id
```

### Excluir livro

```http
DELETE /api/livros/:id
```

## Exemplo de Registro

```json
{
  "titulo": "O Pequeno Príncipe",
  "autor": "Antoine de Saint-Exupéry",
  "anoPublicacao": 1943,
  "status": "disponivel"
}
```

## Objetivo do Projeto

Feito por Abigail Maria Gonçalves Nazário.
Este projeto foi desenvolvido com o objetivo de praticar conceitos de desenvolvimento mobile, criação de APIs REST, integração entre frontend e backend e manipulação de banco de dados NoSQL utilizando MongoDB.
