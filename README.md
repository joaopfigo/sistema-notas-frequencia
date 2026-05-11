# Sistema de Notas e Frequência (teste prático DTI Digital)

Esse repositório contém a minha solução para o teste prático de estágio em desenvolvimento na **DTI Digital**.

A proposta é bem direta: ter um pequeno sistema para cadastrar alunos, registrar notas e frequência e, a partir disso, calcular algumas estatísticas simples da turma.

O projeto está dividido em duas partes:

* **backend/** – API REST em Java (Spring Boot), onde ficam as regras de negócio e os cálculos.
* **frontend/** – aplicação em React Native com Expo (rodando em modo web), que consome a API e mostra os dados em uma tela única para o professor.

---

## Tecnologias utilizadas

### Backend

* Java 17
* Spring Boot 3.3.5
* Maven

### Frontend

* Node.js (18+)
* npm
* Expo + React Native (modo web)

---

## Estrutura de pastas

```text
backend/   → API Java (Spring Boot)
frontend/  → App React Native (Expo)
````

---

## Como rodar o backend (Java / Spring Boot)

**Pré-requisitos**

* JDK 17 instalado e configurado (`java -version`)
* Maven configurado no PATH (`mvn -version`)

**Passos**

```bash
cd backend
mvn spring-boot:run
```

A API sobe por padrão em:

```text
http://localhost:8080
```

## Como rodar o frontend (React Native / Expo – modo web)

**Pré-requisitos**

* Node.js 18+ e npm instalados

**Passos**

```bash
cd frontend
npm install
npm run web
```

O Expo vai mostrar no terminal um endereço para acessar pelo navegador, geralmente algo como:

```text
http://localhost:8081
```

O frontend espera que o backend esteja rodando em:

```text
http://localhost:8080/alunos
```

Por padrão, o frontend usa `http://localhost:8080` como base da API.
Se quiser apontar para outro host (por exemplo, IP de outra máquina na rede), basta definir a variável de ambiente:

```text
EXPO_PUBLIC_API_URL
```

---

## O que o sistema faz

A tela principal foi pensada para o “Professor Carlos” acompanhar a turma em um lugar só. Nela é possível:

* Cadastrar novos alunos com **nome**, **frequência** e **5 notas** (uma para cada disciplina).
* Ver a lista completa dos alunos cadastrados, inclusive média geral de cada um.
* Ver quem está **acima da média da turma**.
* Ver quem está com **frequência abaixo do limite**.
* Ver a **média da turma em cada disciplina**.

### Fluxo de cadastro

1. O usuário preenche o formulário com:

   * Nome do aluno
   * Frequência (%)
   * 5 notas (0 a 10)
2. O frontend valida campos vazios e faixas de valores.
3. Os dados são enviados via `POST /alunos` para o backend.
4. O backend valida novamente, calcula a média geral do aluno, gera o ID e guarda o registro em memória.
5. O frontend recarrega os dados e atualiza os blocos da tela (lista completa, acima da média, frequência baixa e médias por disciplina).

---

## Regras de negócio (backend)

No cadastro de um aluno, são aplicadas as seguintes regras:

### Campos obrigatórios

* Nome não pode ser vazio.
* Frequência é obrigatória.
* É obrigatório informar **exatamente 5 notas**.

### Faixas de valores

* Frequência deve estar entre **0 e 100**.
* Cada nota deve estar entre **0 e 10**.

### Cálculos

* **Média geral do aluno**: média aritmética simples das 5 notas.
* **Média da turma**: média aritmética das médias gerais de todos os alunos.
* **Médias por disciplina**: para cada posição da lista de notas (1 a 5), o backend soma a nota daquela disciplina de todos os alunos e divide pela quantidade de alunos que têm nota válida naquela disciplina.

Se algum dado vier fora das regras, a API responde com **HTTP 400 (Bad Request)** e uma mensagem de erro explicando o problema.

---

## Endpoints principais da API

Base URL: `http://localhost:8080`

### `GET /alunos`

Lista todos os alunos cadastrados.

### `POST /alunos`

Cadastra um novo aluno.

**Exemplo de corpo JSON:**

```json
{
  "nome": "Fulano",
  "frequencia": 90,
  "notas": [8.0, 7.5, 9.0, 6.5, 8.5]
}
```

### `DELETE /alunos`

Remove todos os alunos (limpa o "banco" em memória).

### `DELETE /alunos/{id}`

Remove um aluno específico pelo ID.

### `GET /alunos/acima-media-turma`

Retorna apenas os alunos com média geral **acima da média da turma**.

### `GET /alunos/frequencia-baixa?limite=75`

Retorna alunos com frequência **abaixo** do limite informado (padrão 75%).

### `GET /alunos/medias-disciplinas`

Retorna um vetor com as médias da turma em cada disciplina (5 posições), por exemplo:

```json
[7.5, 8.2, 6.9, 9.0, 7.0]
```

---

## Decisões de implementação

* O backend usa um **“banco de dados” em memória** (uma lista em Java). Para o contexto do teste, isso foi suficiente.
* As regras de negócio (validações e cálculos) foram concentradas em um serviço (`AlunoServico`), deixando o controller mais enxuto.
* O CORS foi liberado para `*` apenas para facilitar os testes locais com o frontend.
* O frontend foi feito em uma única tela, focando em deixar as informações mais importantes visíveis de forma direta para o professor.

---

## Limitações e possíveis melhorias

Como o foco aqui é o teste prático, algumas coisas ficaram de fora de propósito:

* Não há persistência em banco de dados real (todos os dados somem ao reiniciar o backend).
* Não há autenticação nem controle de usuários.
* Não há testes automatizados (unitários/integrados).


