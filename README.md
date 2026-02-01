# YUSO-2 — Nawora

Este repositório contém o componente **Nawora**, um botão React minimalista e acessível, escrito em TypeScript.

## Instalação

Como dependências peer, você precisa ter `react` e `react-dom` no seu projeto.

```bash
npm i nawora
```

## Uso

```tsx
import { Nawora } from "nawora";

export function Exemplo() {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Nawora label="Nawora" onClick={() => console.log("clicou")} />
      <Nawora label="Outline" variant="outline" />
      <Nawora label="Ghost" variant="ghost" />
      <Nawora label="Desabilitado" disabled />
    </div>
  );
}
```

## API

- `label: string` (obrigatório)
- `variant?: "solid" | "outline" | "ghost"` (padrão: `"solid"`)
- `size?: "sm" | "md" | "lg"` (padrão: `"md"`)
- `disabled?: boolean` (padrão: `false`)
- `onClick?: (event) => void`