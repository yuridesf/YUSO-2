import * as react_jsx_runtime from 'react/jsx-runtime';
import * as React from 'react';

type NaworaVariant = "solid" | "outline" | "ghost";
type NaworaSize = "sm" | "md" | "lg";
type NaworaProps = {
    /**
     * Texto exibido no botão.
     */
    label: string;
    /**
     * Variação visual do botão.
     * @default "solid"
     */
    variant?: NaworaVariant;
    /**
     * Tamanho do botão.
     * @default "md"
     */
    size?: NaworaSize;
    /**
     * Desabilita interação.
     * @default false
     */
    disabled?: boolean;
    /**
     * Callback de clique.
     */
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    /**
     * Permite sobrescrever estilos.
     */
    style?: React.CSSProperties;
    /**
     * Classe CSS extra.
     */
    className?: string;
    /**
     * Atributo data-testid para testes.
     */
    "data-testid"?: string;
};
/**
 * Nawora: um botão minimalista e acessível.
 */
declare function Nawora({ label, variant, size, disabled, onClick, style, className, "data-testid": dataTestId }: NaworaProps): react_jsx_runtime.JSX.Element;

export { Nawora, type NaworaProps, type NaworaSize, type NaworaVariant };
