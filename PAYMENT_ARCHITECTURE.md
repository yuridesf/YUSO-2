# Arquitetura de Pagamentos para SaaS de Suplementos

Este documento detalha as opções para integrar pagamentos no SaaS, garantindo que os valores das vendas vão diretamente para os lojistas, com ou sem comissionamento automático para a plataforma.

## Opção 1: Split de Pagamento (Avançada / Recomendada para SaaS)

Esta é a abordagem padrão para marketplaces e plataformas SaaS modernas (como Shopify, iFood, Uber).

### Como funciona
1. O cliente final realiza o pagamento no checkout do seu SaaS.
2. O processador de pagamentos (Gateway) recebe o valor total.
3. Automaticamente, o Gateway divide o valor conforme regras pré-definidas:
   - **X% ou Valor Fixo** vai para a conta do seu SaaS (sua receita).
   - **O restante** vai para a conta do Lojista (sub-conta conectada).
4. O dinheiro cai direto na conta virtual do lojista no provedor de pagamento, sem passar pela conta bancária da sua empresa.

### Ferramentas Recomendadas
*   **Stripe Connect:** Padrão ouro global. Excelente documentação e API. Permite onboarding "white-label" (Express/Custom) onde o lojista cria a conta Stripe dentro do seu fluxo.
*   **Pagar.me (Pagar.me for Platforms):** Muito forte no Brasil. Permite split complexo, antecipação de recebíveis para lojistas, etc.
*   **Mercado Pago (Marketplace):** Boa opção na América Latina. O lojista conecta a conta MP dele ao seu app via OAuth.
*   **Asaas (Conta e Split):** Opção brasileira robusta que facilita a criação de sub-contas para os clientes.
*   **Iugu:** Focada em B2B e marketplaces, excelente para gestão de assinaturas e splits.

### Prós
*   **Monetização Automática:** Você garante sua comissão na fonte.
*   **Controle:** Experiência de checkout unificada e profissional.
*   **Compliance:** O Gateway resolve a divisão legal e tributária dos fluxos (em muitos casos).

### Contras
*   **Complexidade de Implementação:** Requer criar fluxo de "Onboarding" (o lojista precisa autorizar seu app a gerenciar pagamentos dele).
*   **Burocracia:** Algumas ferramentas exigem aprovação do seu modelo de negócio.

---

## Opção 2: Integração Direta / Credenciais do Cliente (Simples)

O lojista traz a própria conta de pagamento ("Bring Your Own Gateway").

### Como funciona
1. O Lojista cria uma conta num gateway (ex: Mercado Pago) por conta própria.
2. Nas configurações da loja dentro do seu SaaS, ele cola as credenciais de API (Public Key / Access Token) dele.
3. Quando um cliente compra na loja dele, seu backend usa as credenciais **DELE** para processar a venda.
4. 100% do dinheiro vai para o lojista.

### Ferramentas Recomendadas
*   Qualquer gateway com API pública (Mercado Pago, PagSeguro, Stripe, PayPal).

### Prós
*   **Extrema Simplicidade:** Basta salvar as chaves no banco de dados e usá-las na hora de instanciar o SDK de pagamento.
*   **Zero Risco Financeiro:** O dinheiro nem "passa perto" da sua estrutura. Chargebacks são problema exclusivo do lojista.

### Contras
*   **Difícil Monetizar Transações:** Como o dinheiro vai todo para ele, você não consegue "morder" uma taxa automaticamente por venda. Você teria que cobrar uma mensalidade (SaaS puro) do lojista via boleto/cartão separado.
*   **Experiência Fragmentada:** Se o lojista configurar errado a chave API, a loja dele para de vender e ele vai culpar o sistema.

## Resumo Comparativo

| Característica | Split de Pagamento (Avançado) | Credenciais Diretas (Simples) |
| :--- | :--- | :--- |
| **Destino do $$** | Conta do Lojista (após descontar sua taxa) | 100% Conta do Lojista |
| **Sua Receita** | Automática por venda (Taxa de Transação) | Cobrança separada (Mensalidade) |
| **Complexidade** | Alta (requer OAuth/Onboarding) | Baixa (campo de texto para API Key) |
| **Exemplo** | iFood, Uber, Etsy | Loja Integrada (planos básicos), WordPress |

## Recomendação

Para um SaaS de nicho (suplementos) que deseja escalar:
Recomendo iniciar com **Split de Pagamento** usando **Stripe Connect** ou **Pagar.me**. Embora mais trabalhoso inicialmente, permite que você lucre com o volume de vendas dos seus clientes (Take Rate), o que é o modelo de negócio mais lucrativo para esse tipo de plataforma.
