# YUSO-2

## Quando retorna os tokens?

Na API da OpenAI, a **contagem/uso de tokens** (campo `usage`) só é retornada **quando a geração termina**.

- **Sem streaming (`stream: false`)**: o objeto `usage` vem no **JSON final** da resposta.
- **Com streaming (`stream: true`)**: por padrão, você recebe apenas “pedaços” do texto; a contagem de tokens costuma aparecer **somente no último evento/chunk** *se* você habilitar o envio de `usage`.

### Exemplo (sem streaming)

Você recebe `usage` no final da resposta:

```json
{
  "output_text": "…",
  "usage": {
    "input_tokens": 12,
    "output_tokens": 34,
    "total_tokens": 46
  }
}
```

### Exemplo (com streaming)

Para receber `usage` no streaming, habilite a opção de incluir `usage` no stream (por exemplo, `stream_options: { "include_usage": true }`, quando suportado pela SDK/endpoint). A contagem virá **no último evento** do stream.

```json
{ "type": "response.output_text.delta", "delta": "Olá" }
{ "type": "response.output_text.delta", "delta": " mundo" }
{ "type": "response.completed", "response": { "usage": { "input_tokens": 12, "output_tokens": 34, "total_tokens": 46 } } }
```

## Observações

- Se a requisição **falhar antes de completar**, pode não haver `usage`.
- Algumas SDKs expõem `usage` via callbacks/eventos; a regra geral é a mesma: **só aparece ao final**.