
# InfraControl — Gestão de Ativos de TI

## Sobre o projeto

O InfraControl é um sistema corporativo web desenvolvido
para a empresa fictícia InfraControl Soluções em TI,
com o objetivo de centralizar o gerenciamento de ativos
de infraestrutura de tecnologia da informação.

O projeto foi desenvolvido como atividade acadêmica da
disciplina de Desenvolvimento de Sistemas Corporativos,
do curso de Tecnologia em Sistemas para Internet.

## Funcionalidades

- Autenticação de usuários.
- Autorização por perfil de acesso.
- Dashboard com indicadores de equipamentos.
- Cadastro, edição e exclusão de equipamentos.
- Gerenciamento de categorias e setores.
- Pesquisa e filtragem de equipamentos.
- Controle de status dos ativos.
- Validação de patrimônio e endereço MAC.
- Relatórios de inventário.
- Exportação de relatórios em CSV.
- Impressão e salvamento de relatórios em PDF.
- Persistência em banco de dados relacional.
- Comunicação entre front-end e back-end via API REST.

## Tecnologias utilizadas

- Java 21
- Spring Boot
- Spring MVC
- Spring Security
- Spring Data JPA
- Hibernate
- Apache Tomcat embarcado
- Maven
- MariaDB
- HTML5
- CSS3
- JavaScript
- Bootstrap
- Thymeleaf
- Eclipse IDE
- Git e GitHub

## Arquitetura

O sistema utiliza o padrão MVC e uma arquitetura
organizada em camadas:

| Camada | Responsabilidade |
|---|---|
| Controller | Disponibilização das interfaces |
| REST | Comunicação via HTTP e JSON |
| Service | Regras de negócio e validações |
| Repository | Acesso e persistência dos dados |
| Model | Entidades e relacionamentos |
| Config | Configurações de segurança |
| Templates | Interfaces HTML |
| Static | Arquivos CSS e JavaScript |

## Requisitos para execução

- JDK 21 instalado.
- MariaDB Server instalado e em execução.
- Git instalado, caso utilize a clonagem.
- Conexão com a internet para baixar dependências Maven
  e recursos visuais do Bootstrap.

Não é necessário instalar o Apache Tomcat separadamente,
pois ele está incorporado ao Spring Boot.

Também não é necessário instalar o Maven separadamente,
pois o projeto disponibiliza o Maven Wrapper.

## Configuração do banco de dados

Execute o arquivo:

    database/setup.sql

Utilize uma conta administrativa do MariaDB para executar
o script.

Configuração padrão:

- Host: localhost
- Porta: 3306
- Banco: infracontrol
- Usuário: infracontrol
- Senha de demonstração: InfraControl@2026

As tabelas serão criadas automaticamente pelo Hibernate
durante a inicialização da aplicação.

Caso o usuário do banco já exista, utilize a senha
configurada anteriormente ou ajuste suas credenciais.

## Executando o projeto no Windows

Abra o PowerShell na pasta raiz do projeto.

Configure a variável de ambiente:

    $env:DB_PASSWORD = "InfraControl@2026"

Execute a aplicação:

    .\mvnw.cmd spring-boot:run

Após a inicialização, acesse:

    http://localhost:8080

## Executando no Linux

Na pasta raiz do projeto:

    export DB_PASSWORD='InfraControl@2026'
    chmod +x mvnw
    ./mvnw spring-boot:run

## Executando pelo Eclipse

1. Abra o Eclipse IDE.
2. Selecione File > Import.
3. Selecione Maven > Existing Maven Projects.
4. Informe a pasta raiz do projeto.
5. Aguarde o download das dependências.
6. Configure a variável DB_PASSWORD em Run Configurations,
   na aba Environment.
7. Execute a classe principal como Spring Boot App.
8. Acesse http://localhost:8080.

## Credenciais de acesso ao sistema

| Perfil | Usuário | Senha |
|---|---|---|
| Administrador | admin | Admin@123 |
| Operador | operador | Operador@123 |

As credenciais são destinadas exclusivamente à
demonstração acadêmica.

Os usuários são configurados em memória pelo Spring
Security, com codificação de senhas utilizando BCrypt.

## Controle de acesso

| Funcionalidade | Administrador | Operador |
|---|---|---|
| Dashboard | Sim | Sim |
| Consultar equipamentos | Sim | Sim |
| Cadastrar equipamentos | Sim | Sim |
| Editar equipamentos | Sim | Sim |
| Excluir equipamentos | Sim | Não |
| Gerenciar categorias | Sim | Não |
| Gerenciar setores | Sim | Não |
| Emitir relatórios | Sim | Sim |

## API REST

| Método | Endpoint | Funcionalidade |
|---|---|---|
| GET | /api/dashboard | Indicadores |
| GET | /api/equipamentos | Listar equipamentos |
| GET | /api/equipamentos/{id} | Consultar equipamento |
| POST | /api/equipamentos | Cadastrar equipamento |
| PUT | /api/equipamentos/{id} | Atualizar equipamento |
| DELETE | /api/equipamentos/{id} | Excluir equipamento |
| GET | /api/categorias | Listar categorias |
| POST | /api/categorias | Cadastrar categoria |
| PUT | /api/categorias/{id} | Atualizar categoria |
| DELETE | /api/categorias/{id} | Excluir categoria |
| GET | /api/setores | Listar setores |
| POST | /api/setores | Cadastrar setor |
| PUT | /api/setores/{id} | Atualizar setor |
| DELETE | /api/setores/{id} | Excluir setor |

Os endpoints são protegidos por autenticação e controle
de acesso. Operações de escrita também utilizam
proteção CSRF.

## Caso de uso — Cadastrar equipamento

**Identificação:** UC01

**Ator:** Administrador ou operador.

**Objetivo:** Registrar um novo ativo de TI no sistema.

**Pré-condições:**

- Usuário autenticado.
- Existência de uma categoria cadastrada.
- Existência de um setor cadastrado.

**Fluxo principal:**

1. O usuário acessa o módulo de equipamentos.
2. Seleciona a opção Novo equipamento.
3. Informa patrimônio, fabricante e modelo.
4. Informa número de série e endereço MAC, se disponíveis.
5. Seleciona categoria, setor e status.
6. Solicita o salvamento.
7. O sistema valida as informações.
8. O nome do equipamento é gerado automaticamente.
9. O equipamento é armazenado no banco de dados.
10. O sistema apresenta uma mensagem de sucesso.

**Fluxos alternativos:**

- Patrimônio duplicado: cadastro rejeitado.
- Campos obrigatórios vazios: cadastro rejeitado.
- Endereço MAC inválido: cadastro rejeitado.
- Categoria ou setor inexistente: cadastro rejeitado.

**Pós-condição:**

O equipamento encontra-se disponível para consultas,
relatórios e contabilização no Dashboard.

## Relatórios

O sistema permite gerar relatórios de inventário
utilizando filtros por categoria, setor e status.

Os resultados podem ser exportados em CSV ou impressos
e salvos em PDF pelo navegador.

## Autor

José Alisson da Silva Nunes

Curso: Tecnologia em Sistemas para Internet

Universidade do Estado do Rio Grande do Norte — UERN

Disciplina: Desenvolvimento de Sistemas Corporativos

## Finalidade

Projeto desenvolvido para fins acadêmicos.
