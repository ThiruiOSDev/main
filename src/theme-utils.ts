import { Platform } from 'react-native';
import { StringNumberObject, TypographyVariantItem } from './types';
import { DefaultTheme, ThemeProps } from 'styled-components/native';
import { fontMain } from './typography';

export function unitPx(amount: number) {
  return function (props: ThemeProps<DefaultTheme>) {
    return props.theme.unit(amount) + 'px';
  };
}

export function pxToNumber(value: string) {
  return parseInt(value.replace('px', ''));
}

export function typographyToUnitless(
  typographyVariant: StringNumberObject,
): StringNumberObject {
  return Object.entries(typographyVariant).reduce(
    (updatedObject: StringNumberObject, [key, value]) => {
      if (typeof value === 'string') {
        if (value.endsWith('px')) {
          updatedObject[key] = pxToNumber(value);
        } else if (!isNaN(Number(value))) {
          updatedObject[key] = Number(value);
        } else {
          updatedObject[key] = value;
        }
      } else {
        updatedObject[key] = value;
      }

      return updatedObject;
    },
    {},
  );
}

export function fontVerticalAlignmentFix(
  typographyVariant: TypographyVariantItem,
  unitLess?: false,
): { marginTop: string } | undefined;

export function fontVerticalAlignmentFix(
  typographyVariant: TypographyVariantItem,
  unitLess: true,
): { marginTop: number } | undefined;

export function fontVerticalAlignmentFix(
  typographyVariant: TypographyVariantItem,
  unitLess?: boolean,
): { marginTop: number } | { marginTop: string } | undefined {
  const { fontSize } = typographyVariant;

  // fontMargin calculates and lifts Saans font with 10% of it's size
  const fontMargin = Math.round(pxToNumber(fontSize) * 0.1) * -1;
  const fontMainVariants = Object.values(fontMain);

  if (
    Platform.OS === 'android' &&
    [...fontMainVariants].includes(typographyVariant.fontFamily)
  ) {
    if (unitLess) {
      return { marginTop: fontMargin };
    }

    return {
      marginTop: `${fontMargin}px`,
    };
  }

  return;
}

export function pxToUnit(px: number, theme: DefaultTheme) {
  return px / theme.unit(1);
}

export type GetColorFn = (
  colors: ThemeProps<DefaultTheme>['theme']['colors'],
) => string;

export function color(getColor: GetColorFn) {
  return function (props: ThemeProps<DefaultTheme>) {
    return getColor(props.theme.colors);
  };
}
