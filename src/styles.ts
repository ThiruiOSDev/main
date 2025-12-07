import { TypographyVariantName } from "./types"
export type TextAlign = 'left' | 'right' | 'center';

export type LinkProps = {
    disabled?: boolean;
    bold?: boolean;
    variant?: TypographyVariantName;
}