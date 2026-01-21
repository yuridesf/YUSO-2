# Sistema de Pagamentos para SaaS de Lojas de Suplementos

## Visão Geral do Problema

Você precisa de uma solução de **pagamentos para marketplace/plataforma**, onde:
- Cada loja tem seu próprio link e vitrine
- O dinheiro vai **diretamente para a conta do lojista**
- Você (plataforma) pode cobrar uma taxa/comissão

Isso é conhecido como **Split de Pagamentos** ou **Marketplace Payments**.

---

## Opções de Integração

### 🟢 FORMA SIMPLES (Recomendada para começar)

#### 1. **Stripe Connect** (Internacional)
- **Como funciona:** Cada loja cria uma conta Stripe conectada à sua plataforma
- **Prós:**
  - Onboarding simplificado para lojistas
  - Split automático de pagamentos
  - Dashboard para cada lojista
  - Suporte a PIX (no Brasil)
- **Contras:**
  - Taxas um pouco mais altas
  - Requer conta internacional
- **Taxa:** 2,9% + R$ 0,50 por transação + taxa do split
- **Dificuldade de integração:** ⭐⭐ (Fácil)

```javascript
// Exemplo básico Stripe Connect
const stripe = require('stripe')('sk_test_...');

// Criar conta conectada para lojista
const account = await stripe.accounts.create({
  type: 'express',
  country: 'BR',
  email: 'loja@email.com',
  capabilities: {
    card_payments: {requested: true},
    transfers: {requested: true},
  },
});

// Criar pagamento com split
const paymentIntent = await stripe.paymentIntents.create({
  amount: 10000, // R$ 100,00
  currency: 'brl',
  application_fee_amount: 500, // Sua comissão: R$ 5,00
  transfer_data: {
    destination: 'acct_lojista123', // Conta do lojista
  },
});
```

---

#### 2. **Mercado Pago Split** (Brasil - Mais simples)
- **Como funciona:** Pagamentos com divisão automática via Mercado Pago
- **Prós:**
  - Muito popular no Brasil
  - PIX integrado
  - Fácil onboarding para lojistas
  - SDK bem documentado
- **Contras:**
  - Limitado ao ecossistema Mercado Livre
- **Taxa:** 4,99% para cartão / 0,99% para PIX
- **Dificuldade de integração:** ⭐ (Muito Fácil)

```javascript
// Exemplo Mercado Pago com Split
const mercadopago = require('mercadopago');

mercadopago.configure({
  access_token: 'ACCESS_TOKEN'
});

const payment = await mercadopago.payment.create({
  transaction_amount: 100,
  description: 'Suplemento Whey Protein',
  payment_method_id: 'pix',
  payer: { email: 'cliente@email.com' },
  marketplace_fee: 5, // Sua comissão
  // O resto vai para o lojista
});
```

---

#### 3. **PagSeguro Split** (Brasil)
- **Como funciona:** Sistema de split nativo do PagSeguro
- **Prós:**
  - Muito usado no Brasil
  - Suporte a múltiplos métodos de pagamento
  - PIX integrado
- **Contras:**
  - Interface de admin menos moderna
- **Taxa:** 4,99% cartão / 1% PIX
- **Dificuldade de integração:** ⭐⭐ (Fácil)

---

### 🟡 FORMA INTERMEDIÁRIA

#### 4. **Pagar.me (Stone)** 
- **Como funciona:** API robusta com marketplace solution
- **Prós:**
  - API muito bem documentada
  - Split flexível
  - Suporte técnico brasileiro
  - Antifraude integrado
- **Contras:**
  - Precisa de aprovação comercial
- **Taxa:** Negociável (geralmente 2,5% - 4%)
- **Dificuldade de integração:** ⭐⭐⭐ (Médio)

```javascript
// Exemplo Pagar.me Split
const pagarme = require('pagarme');

const client = await pagarme.client.connect({ 
  api_key: 'ak_test_...' 
});

const transaction = await client.transactions.create({
  amount: 10000,
  payment_method: 'credit_card',
  split_rules: [
    {
      recipient_id: 're_lojista123',
      percentage: 95, // 95% para o lojista
      liable: true,
      charge_processing_fee: false
    },
    {
      recipient_id: 're_suaplataforma',
      percentage: 5, // 5% sua comissão
      liable: true,
      charge_processing_fee: true
    }
  ]
});
```

---

#### 5. **Asaas** (Brasil - Ótimo para SaaS)
- **Como funciona:** Plataforma completa com split e cobrança recorrente
- **Prós:**
  - Excelente para SaaS
  - Boleto, PIX e cartão
  - API simples
  - Conta digital para cada lojista
- **Contras:**
  - Menos conhecido
- **Taxa:** 2,99% cartão / R$ 1,99 boleto / 1% PIX
- **Dificuldade de integração:** ⭐⭐ (Fácil)

---

### 🔴 FORMA AVANÇADA (Para escala)

#### 6. **Adyen for Platforms**
- **Como funciona:** Solução enterprise para marketplaces
- **Prós:**
  - Escala global
  - Compliance robusto
  - Multi-moeda
- **Contras:**
  - Complexo de implementar
  - Alto volume mínimo
- **Dificuldade de integração:** ⭐⭐⭐⭐⭐ (Complexo)

---

#### 7. **Zoop** (White-label Brasil)
- **Como funciona:** Infraestrutura de pagamentos white-label
- **Prós:**
  - Pode criar sua própria marca de pagamentos
  - Total controle
  - API flexível
- **Contras:**
  - Mais complexo
  - Precisa de volume
- **Dificuldade de integração:** ⭐⭐⭐⭐ (Avançado)

---

## Comparativo Rápido

| Ferramenta | Dificuldade | Taxas | PIX | Melhor Para |
|------------|-------------|-------|-----|-------------|
| Mercado Pago | ⭐ | 4,99%/0,99% | ✅ | Começar rápido |
| Stripe Connect | ⭐⭐ | 2,9% + fixo | ✅ | Escala internacional |
| PagSeguro | ⭐⭐ | 4,99%/1% | ✅ | Mercado brasileiro |
| Asaas | ⭐⭐ | 2,99%/1% | ✅ | SaaS B2B |
| Pagar.me | ⭐⭐⭐ | Negociável | ✅ | Controle total |
| Zoop | ⭐⭐⭐⭐ | Negociável | ✅ | White-label |
| Adyen | ⭐⭐⭐⭐⭐ | Enterprise | ✅ | Alto volume |

---

## Minha Recomendação

### Para Começar (MVP):
1. **Mercado Pago Split** - Mais fácil, popular no Brasil
2. **Stripe Connect** - Se quiser expandir internacionalmente

### Para Crescer:
1. **Pagar.me** - Melhor custo-benefício com controle
2. **Asaas** - Se tiver muitas cobranças recorrentes

### Para Escalar:
1. **Zoop** ou **Adyen** - Quando tiver volume significativo

---

## Fluxo Típico de Implementação

```
1. Lojista se cadastra na sua plataforma
         ↓
2. Sistema cria conta/subconta no gateway de pagamento
         ↓
3. Lojista completa verificação (KYC/documentos)
         ↓
4. Lojista pode receber pagamentos
         ↓
5. Cliente compra produto
         ↓
6. Pagamento é processado com split:
   - X% vai para o lojista
   - Y% vai para sua plataforma (comissão)
         ↓
7. Dinheiro é depositado automaticamente
```

---

## Considerações Importantes

### Compliance e KYC
- Todas as plataformas exigem verificação de identidade dos lojistas
- Você precisa coletar: CNPJ/CPF, documentos, dados bancários

### Chargebacks
- Defina claramente quem é responsável por estornos
- A maioria permite configurar isso no split

### Antifraude
- Mercado Pago, Stripe e Pagar.me têm antifraude integrado
- Essencial para reduzir perdas

### Impostos
- Consulte um contador sobre a tributação de comissões de marketplace
- O split facilita a separação fiscal

---

## Próximos Passos

1. Escolha uma plataforma para começar (sugiro Mercado Pago ou Stripe)
2. Crie uma conta de desenvolvedor
3. Faça testes no ambiente sandbox
4. Implemente o onboarding de lojistas
5. Teste o fluxo completo de pagamento com split
6. Vá para produção

---

## Links Úteis

- [Mercado Pago Developers](https://www.mercadopago.com.br/developers)
- [Stripe Connect Docs](https://stripe.com/docs/connect)
- [Pagar.me Docs](https://docs.pagar.me/)
- [Asaas API](https://docs.asaas.com/)
- [PagSeguro Developers](https://dev.pagseguro.uol.com.br/)
- [Zoop Docs](https://docs.zoop.co/)

---

*Documento criado para auxiliar na escolha do sistema de pagamentos para SaaS de lojas de suplementos.*
