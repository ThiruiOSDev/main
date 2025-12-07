import { Text } from 'react-native';
import styled, { DefaultTheme } from 'styled-components/native';
import { TypographyVariantName } from './types';
import { LinkProps, TextAlign } from './styles';
import { fontVerticalAlignmentFix } from './theme-utils';

export const getLinkTextFontWeight = (theme: DefaultTheme) =>
  theme.typography.font.semiBold;

function getElementStyle(
  theme: DefaultTheme,
  typographyVariant: TypographyVariantName,
) {
  return {
    ...theme.typography.variant[typographyVariant],
    ...fontVerticalAlignmentFix(theme.typography.variant[typographyVariant]),
  };
}

export const LinkText = styled(Text)<
  LinkProps & { align?: TextAlign; color?: string }
>`
  color: ${({ disabled, color, theme }) => {
    if (color) {
      return color;
    }

    return disabled
      ? theme.colors.textLink.disabled
      : theme.colors.textLink.active;
  }};
  ${({ theme, variant }) => theme.typography.variant[variant || 'subhead']};
  ${({ bold, theme }) => bold && getLinkTextFontWeight(theme)};
  ${({ theme }) =>
    fontVerticalAlignmentFix(theme.typography.variant.largeTitle)};
  text-align: ${props => props.align || 'auto'};
`;

export const LargeTitle = styled(Text)<{ align?: TextAlign; color?: string }>`
  color: ${({ color, theme }) => color || theme.colors.text.night.base};
  ${({ theme }) => getElementStyle(theme, 'largeTitle')};
  text-align: ${props => props.align || 'auto'};
`;

export const Title1 = styled(Text)<{ align?: TextAlign; color?: string }>`
  color: ${({ color, theme }) => color || theme.colors.text.night.base};
  ${({ theme }) => getElementStyle(theme, 'title1')};
  text-align: ${({ align }) => align || 'auto'};
`;

export const Title2 = styled(Text)<{ align?: TextAlign; color?: string }>`
  color: ${({ color, theme }) => color || theme.colors.text.night.base};
  ${({ theme }) => getElementStyle(theme, 'title2')};
  text-align: ${({ align }) => align || 'auto'};
`;

export const Title3 = styled(Text)<{ align?: TextAlign; color?: string }>`
  color: ${({ color, theme }) => color || theme.colors.text.night.base};
  ${({ theme }) => getElementStyle(theme, 'title3')};
  text-align: ${({ align }) => align || 'auto'};
`;

export const Headline = styled(Text)<{ align?: TextAlign; color?: string }>`
  color: ${({ color, theme }) => color || theme.colors.text.night.base};
  ${({ theme }) => getElementStyle(theme, 'headline')};
  text-align: ${({ align }) => align || 'auto'};
`;

export const Body = styled(Text)<{ align?: TextAlign; color?: string }>`
  color: ${({ color, theme }) => color || theme.colors.text.night.base};
  ${({ theme }) => getElementStyle(theme, 'body')};
  text-align: ${({ align }) => align || 'auto'};
`;

export const Callout = styled(Text)<{ align?: TextAlign; color?: string }>`
  color: ${({ color, theme }) => color || theme.colors.text.night.light};
  ${({ theme }) => getElementStyle(theme, 'callout')};
  text-align: ${({ align }) => align || 'auto'};
`;

export const Subhead = styled(Text)<{ align?: TextAlign; color?: string }>`
  color: ${({ color, theme }) => color || theme.colors.text.night.base};
  ${({ theme }) => getElementStyle(theme, 'subhead')};
  text-align: ${({ align }) => align || 'auto'};
`;

export const Footnote = styled(Text)<{ align?: TextAlign; color?: string }>`
  color: ${({ color, theme }) => color || theme.colors.text.night.lighter};
  ${({ theme }) => getElementStyle(theme, 'footnote')};
  text-align: ${({ align }) => align || 'auto'};
`;

export const Caption1 = styled(Text)<{ align?: TextAlign; color?: string }>`
  color: ${({ color, theme }) => color || theme.colors.text.night.lighter};
  ${({ theme }) => getElementStyle(theme, 'caption1')};
  text-align: ${({ align }) => align || 'auto'};
`;

export const Caption2 = styled(Text)<{
  align?: TextAlign;
  color?: string;
}>`
  color: ${({ color, theme }) => color || theme.colors.text.night.lighter};
  ${({ theme }) => getElementStyle(theme, 'caption2')};
  text-align: ${({ align }) => align || 'auto'};
`;
