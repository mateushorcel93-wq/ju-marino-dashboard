# ARCHITECTURE — JU MARINO CRM

## 1. Arquitetura Geral

Next.js (Frontend)
    ↓
Supabase Client
    ↓
Supabase Database

Sem backend próprio nesta fase.
Sem servidor intermediário.
Sem API customizada.

---

## 2. Estrutura de Pastas

src/
  app/
    login/
    dashboard/
  lib/
    supabaseClient.js

---

## 3. Fluxo de Autenticação

Usuário → Login → Supabase Auth → Sessão → Dashboard

Se não autenticado:
Redirecionar para /login

---

## 4. Fluxo de Dados CRM

Dashboard:
- Buscar contatos do Supabase
- Renderizar lista
- Criar novo contato
- Atualizar contato
- Deletar contato

Sem cache avançado.
Sem otimizações prematuras.

---

## 5. Controle de Mudança

Qualquer alteração estrutural deve:
- Atualizar PROJECT_SPEC.md
- Ser validada antes de implementação
- Ter commit separado

---

## 6. Estrutura Evolutiva

Fase 1:
- CRUD + Login

Fase 2:
- Histórico de mensagens

Fase 3:
- Integração WhatsApp

Fase 4:
- IA e automação
