# PROJECT SPEC — JU MARINO CRM (V1)

## 1. Objetivo do Projeto

Desenvolver um Dashboard + CRM + Histórico de Atendimento
exclusivo para o negócio Ju Marino Adestradora.

Este projeto NÃO é multi-tenant.
É single-tenant.
Exclusivo.
Arquitetura simples.
Escalável posteriormente.

---

## 2. Stack Oficial

Frontend:
- Next.js (App Router)
- React
- Supabase Client

Backend:
- Supabase (Postgres + Auth + API)

Infra:
- GitHub (controle de versão)
- Antigravity (arquiteto + executor)
- Futuramente: OpenClaw + GLM-5

---

## 3. Escopo da V1 (Primeira Versão)

### 3.1 Autenticação
- Login com email e senha (Supabase Auth)
- Sessão persistente
- Redirecionamento após login

### 3.2 CRM

Tabela principal: contacts

Campos existentes:
- id
- full_name
- phone
- whatsapp_id
- email
- notes
- created_at

Funcionalidades obrigatórias:
- Criar contato
- Listar contatos
- Editar contato
- Visualizar histórico futuro
- Excluir contato (soft delete futuramente)

---

## 4. Proibições

- Não criar novas tabelas sem aprovação explícita.
- Não modificar schema sem instrução.
- Não alterar arquitetura base.
- Não adicionar dependências desnecessárias.
- Não implementar multi-tenant.
- Não implementar microserviços.

---

## 5. Filosofia Técnica

- Simples > Complexo
- Funcional > Estético
- Sequencial > Criativo
- Testável > Teórico

---

## 6. Critério de Qualidade

Cada nova feature deve:
- Ter impacto claro
- Ter código mínimo
- Ser validável no navegador
- Não quebrar login
- Não quebrar CRUD existente

---

## 7. Futuras Integrações (NÃO IMPLEMENTAR AINDA)

- OpenClaw (Agente WhatsApp)
- GLM-5
- Automação n8n
- Multi-tenant
- Dashboard de métricas

Somente após V1 estável.
