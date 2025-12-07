export interface StringNumberObject {
  [key: string]: string | number;
}
export type FontWeightValue = '300' | '400' | '500' | '600' | '700';

type FontWeightKeys = 'light' | 'regular' | 'medium' | 'semiBold' | 'bold';

export type FontWeights = Record<FontWeightKeys, FontWeightValue>;

export type FontStyle = 'normal' | 'italic';

export type TypographyVariantItem = {
  fontSize: string;
  lineHeight: string;
  letterSpacing?: string;
  fontFamily: string;
  fontWeight?: FontWeightValue;
  textTransform?: 'none' | 'capitalize' | 'lowercase' | 'uppercase';
};

export type TypographyVariantName =
  | 'largeTitle'
  | 'title1'
  | 'title2'
  | 'title3'
  | 'headline'
  | 'body'
  | 'callout'
  | 'subhead'
  | 'footnote'
  | 'caption1'
  | 'caption2';

export type TypographyVariant = Record<
  TypographyVariantName,
  TypographyVariantItem
>;
export type Elevation = 0 | 1 | 2 | 3 | 4 | 5;
export type FontFamily = {
  light: string;
  regular: string;
  medium: string;
  semiBold: string;
  bold: string;
  brand: string;
};
export type FontFamilyVariant = 'main' | 'alternative';

export type FontSizeCategory = 'default' | 'xLarge' | 'xxLarge' | 'xxxLarge';
export type FontSizeSet = Record<
  TypographyVariantName,
  Pick<TypographyVariantItem, 'fontSize' | 'lineHeight'>
>;
