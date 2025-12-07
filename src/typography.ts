import { Platform } from 'react-native';
import {
  FontFamily,
  FontFamilyVariant,
  FontSizeCategory,
  FontSizeSet,
  FontStyle,
  FontWeights,
  TypographyVariant,
} from './types';

export const fontWeight: FontWeights = {
  light: '300',
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
};

export const fontStyle: Record<FontStyle, FontStyle> = {
  normal: 'normal',
  italic: 'italic',
};

const fontAlternative: FontFamily = {
  ...Platform.select({
    android: {
      light: 'Roboto_light',
      regular: 'Roboto',
      medium: 'Roboto_medium',
      semiBold: 'Roboto_bold',
      bold: 'Roboto_bold',
      brand: 'Roboto_bold',
    },
    ios: {
      light: 'Roboto-Light',
      regular: 'Roboto',
      medium: 'Roboto-Medium',
      semiBold: 'Roboto-Bold',
      bold: 'Roboto-Bold',
      brand: 'Roboto-Bold',
    },
    default: {
      light: 'Roboto-Light',
      regular: 'Roboto',
      medium: 'Roboto-Medium',
      semiBold: 'Roboto-Bold',
      bold: 'Roboto-Bold',
      brand: 'Roboto-Bold',
    },
  }),
};

export const fontMain: FontFamily = {
  ...Platform.select({
    android: {
      light: 'Saans-Light',
      regular: 'Saans-Regular',
      medium: 'Saans-Medium',
      semiBold: 'Saans-SemiBold',
      bold: 'Saans-SemiBold',
      brand: 'AvoltaDisplay-SemiBold',
    },
    ios: {
      light: 'Saans-Light',
      regular: 'Saans-Regular',
      medium: 'Saans-Medium',
      semiBold: 'Saans-SemiBold',
      bold: 'Saans-SemiBold',
      brand: 'AvoltaDisplay-SemiBold',
    },
    default: {
      light: 'Saans-Light',
      regular: 'Saans-Regular',
      medium: 'Saans-Medium',
      semiBold: 'Saans-SemiBold',
      bold: 'Saans-SemiBold',
      brand: 'AvoltaDisplay-SemiBold',
    },
  }),
};

const fontFamily = {
  main: fontMain,
  alternative: fontAlternative,
};

export const availableFontFamilies = [
  ...Object.values(fontMain),
  ...Object.values(fontAlternative),
];

export const fontAndWeight = (fontFamilyVariant: FontFamilyVariant) => ({
  ...Platform.select({
    android: {
      light: {
        fontFamily: fontFamily[fontFamilyVariant].light,
      },
      regular: {
        fontFamily: fontFamily[fontFamilyVariant].regular,
      },
      medium: {
        fontFamily: fontFamily[fontFamilyVariant].medium,
      },
      semiBold: {
        fontFamily: fontFamily[fontFamilyVariant].semiBold,
      },
      bold: {
        fontFamily: fontFamily[fontFamilyVariant].bold,
      },
      display: {
        fontFamily: fontFamily[fontFamilyVariant].bold,
      },
      brand: {
        fontFamily: fontFamily[fontFamilyVariant].brand,
      },
    },
    ios: {
      light: {
        fontFamily: fontFamily[fontFamilyVariant].light,
        fontWeight: fontWeight.light,
      },
      regular: {
        fontFamily: fontFamily[fontFamilyVariant].regular,
        fontWeight: fontWeight.regular,
      },
      medium: {
        fontFamily: fontFamily[fontFamilyVariant].medium,
        fontWeight: fontWeight.medium,
      },
      semiBold: {
        fontFamily: fontFamily[fontFamilyVariant].semiBold,
        fontWeight: fontWeight.semiBold,
      },
      bold: {
        fontFamily: fontFamily[fontFamilyVariant].bold,
        fontWeight: fontWeight.bold,
      },
      display: {
        fontFamily: fontFamily[fontFamilyVariant].bold,
        fontWeight: fontWeight.bold,
      },
      brand: {
        fontFamily: fontFamily[fontFamilyVariant].brand,
        fontWeight: fontWeight.semiBold,
      },
    },
    default: {
      light: {
        fontFamily: fontFamily[fontFamilyVariant].light,
        fontWeight: fontWeight.light,
      },
      regular: {
        fontFamily: fontFamily[fontFamilyVariant].regular,
        fontWeight: fontWeight.regular,
      },
      medium: {
        fontFamily: fontFamily[fontFamilyVariant].medium,
        fontWeight: fontWeight.medium,
      },
      semiBold: {
        fontFamily: fontFamily[fontFamilyVariant].semiBold,
        fontWeight: fontWeight.semiBold,
      },
      bold: {
        fontFamily: fontFamily[fontFamilyVariant].bold,
        fontWeight: fontWeight.bold,
      },
      display: {
        fontFamily: fontFamily[fontFamilyVariant].bold,
        fontWeight: fontWeight.bold,
      },
      brand: {
        fontFamily: fontFamily[fontFamilyVariant].brand,
        fontWeight: fontWeight.semiBold,
      },
    },
  }),
});

const defaultSize = {
  largeTitle: {
    fontSize: '32px',
    lineHeight: '40px',
  },
  title1: {
    fontSize: '28px',
    lineHeight: '32px',
  },
  title2: {
    fontSize: '24px',
    lineHeight: '28px',
  },
  title3: {
    fontSize: '20px',
    lineHeight: '24px',
  },
  headline: {
    fontSize: '17px',
    lineHeight: '24px',
  },
  body: {
    fontSize: '17px',
    lineHeight: '24px',
  },
  callout: {
    fontSize: '16px',
    lineHeight: '24px',
  },
  subhead: {
    fontSize: '15px',
    lineHeight: '20px',
  },
  footnote: {
    fontSize: '13px',
    lineHeight: '16px',
  },
  caption1: {
    fontSize: '12px',
    lineHeight: '16px',
  },
  caption2: {
    fontSize: '11px',
    lineHeight: '16px',
  },
};

const xLargeSize = {
  largeTitle: {
    fontSize: '34px',
    lineHeight: '41px',
  },
  title1: {
    fontSize: '30px',
    lineHeight: '36px',
  },
  title2: {
    fontSize: '26px',
    lineHeight: '32px',
  },
  title3: {
    fontSize: '22px',
    lineHeight: '28px',
  },
  headline: {
    fontSize: '19px',
    lineHeight: '24px',
  },
  body: {
    fontSize: '19px',
    lineHeight: '24px',
  },
  callout: {
    fontSize: '18px',
    lineHeight: '23px',
  },
  subhead: {
    fontSize: '17px',
    lineHeight: '22px',
  },
  footnote: {
    fontSize: '15px',
    lineHeight: '20',
  },
  caption1: {
    fontSize: '14px',
    lineHeight: '18px',
  },
  caption2: { fontSize: '13px', lineHeight: '18px' },
};

const xxLargeSize = {
  largeTitle: {
    fontSize: '36px',
    lineHeight: '45px',
  },
  title1: {
    fontSize: '32px',
    lineHeight: '38px',
  },
  title2: {
    fontSize: '27px',
    lineHeight: '32px',
  },
  title3: {
    fontSize: '24px',
    lineHeight: '30px',
  },
  headline: {
    fontSize: '21px',
    lineHeight: '26px',
  },
  body: {
    fontSize: '21px',
    lineHeight: '26px',
  },
  callout: {
    fontSize: '20px',
    lineHeight: '25px',
  },
  subhead: {
    fontSize: '19px',
    lineHeight: '24px',
  },
  footnote: {
    fontSize: '17px',
    lineHeight: '22px',
  },
  caption1: {
    fontSize: '16px',
    lineHeight: '21px',
  },
  caption2: {
    fontSize: '15px',
    lineHeight: '20px',
  },
};

const xxxLargeSize = {
  largeTitle: {
    fontSize: '40px',
    lineHeight: '48px',
  },
  title1: {
    fontSize: '34px',
    lineHeight: '40px',
  },
  title2: {
    fontSize: '28px',
    lineHeight: '36px',
  },
  title3: {
    fontSize: '26px',
    lineHeight: '32px',
  },
  headline: {
    fontSize: '23px',
    lineHeight: '28px',
  },
  body: {
    fontSize: '23px',
    lineHeight: '28px',
  },
  callout: {
    fontSize: '22px',
    lineHeight: '28px',
  },
  subhead: {
    fontSize: '21px',
    lineHeight: '28px',
  },
  footnote: {
    fontSize: '19px',
    lineHeight: '24px',
  },
  caption1: {
    fontSize: '18px',
    lineHeight: '24px',
  },
  caption2: {
    fontSize: '17px',
    lineHeight: '20px',
  },
};

const sizes: Record<FontSizeCategory, FontSizeSet> = {
  default: defaultSize,
  xLarge: xLargeSize,
  xxLarge: xxLargeSize,
  xxxLarge: xxxLargeSize,
};

export const typographyVariants = (
  fontFamilyVariant: FontFamilyVariant,
  fontSize: FontSizeCategory,
): TypographyVariant => {
  const fontVariant = fontAndWeight(fontFamilyVariant);

  return {
    largeTitle: {
      ...sizes[fontSize].largeTitle,
      letterSpacing: '0',
      ...fontVariant.brand,
    },
    title1: {
      ...sizes[fontSize].title1,
      letterSpacing: '0',
      ...fontVariant.brand,
    },
    title2: {
      ...sizes[fontSize].title2,
      letterSpacing: '0',
      ...fontVariant.medium,
    },
    title3: {
      ...sizes[fontSize].title3,
      letterSpacing: '0',
      ...fontVariant.medium,
    },
    headline: {
      ...sizes[fontSize].headline,
      letterSpacing: '0',
      ...fontVariant.medium,
    },
    body: {
      ...sizes[fontSize].body,
      letterSpacing: '0',
      ...fontVariant.regular,
    },
    callout: {
      ...sizes[fontSize].callout,
      letterSpacing: '0',
      ...fontVariant.medium,
    },
    subhead: {
      ...sizes[fontSize].subhead,
      letterSpacing: '0',
      ...fontVariant.medium,
    },
    footnote: {
      ...sizes[fontSize].footnote,
      letterSpacing: '0',
      ...fontVariant.regular,
    },
    caption1: {
      ...sizes[fontSize].caption1,
      letterSpacing: '0',
      ...fontVariant.medium,
    },
    caption2: {
      ...sizes[fontSize].caption2,
      letterSpacing: '0',
      ...fontVariant.medium,
    },
  };
};
