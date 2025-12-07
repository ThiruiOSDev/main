// import { rgba } from 'polished';
// import { StatusBarStyle } from 'react-native';
// import { OLD_PALETTE, PALETTE } from './palette';
import { Elevation, FontFamilyVariant, FontSizeCategory } from './types';
import { getElevation } from './properties';
import { fontAndWeight, fontStyle, typographyVariants } from './typography';


const UNIT = 4;

const elevationLevel: Record<string, Elevation> = {
  dialog: 4,
  bottomNavigation: 5,
  surface: 5,
  divider: 5,
  card: 2,
  bottomSheetModal: 5,
};

export function unit(size: number = 1): number {
  return size * UNIT;
}

export function unitPx(size: number = 1) {
  return unit(size) + 'px';
}

const sizes = {
  gridColumnsCount: 12,
  gutter: 16,
  smallGutter: 8,
  textInput: {
    disabled: {
      outlineWidth: 1,
    },
    active: {
      outlineWidth: 1,
    },
  },
  pill: {
    outlineWidth: 1,
  },
  bottomNavigationBarHeight: 14,
};

const borderRadius = {
  radius0: '0px',
  radius4: '4px',
  radius8: '8px',
  radius12: '12px',
  radius16: '16px',
  radius20: '20px',
  radius24: '24px',
  radius32: '32px',
  radius40: '40px',
  radius44: '44px',
};

const zIndexes = {
  splashSpinner: 1,
  inputLabel: 1,
  locationSelect: 1,
  productLabel: 1,
  overlayItem: 1,
  headerActionBar: 2,
  background: -1,
  swapButton: 2,
  textInput: 3,
  banner: 4,
  fullScreenModal: 5,
};

export const theme = (
  fontFamilyVariant: FontFamilyVariant,
  fontSize: FontSizeCategory,
) => {
  return {
    colors: {
      // night: PALETTE.night,
      // day: PALETTE.day,
      // black: OLD_PALETTE.black,
      // white: OLD_PALETTE.white100,
      // core: PALETTE.core,
      // error: PALETTE.heatDark30,
      // success: OLD_PALETTE.success60,
      // warning: OLD_PALETTE.warning60,
      // overlay: rgba(OLD_PALETTE.greyOpacity100, 0.5),
      // cardOverlay: rgba(OLD_PALETTE.greyOpacity100, 0.1),

      textLink: {
        active: '#000',
        disabled: '#111',
      },
      background: {
        surface: {
          dayWhite: '#fff',
          dayGray: '#f6f6f6',
          sand: '#f0e6d2',
          night: '#000', // Assuming this is the color for night
          core: '#121212',
        },
      },
      // button: {
      // primary: {
      // fill: PALETTE.night,
      // press: PALETTE.nightDark80,
      // text: PALETTE.day,
      // pill: {
      // fill: PALETTE.night,
      // border: PALETTE.night,
      // press: PALETTE.nightDark80,
      // },
      // },
      // secondary: {
      // fill: PALETTE.sand,
      // press: PALETTE.sandDark10,
      // text: PALETTE.night,
      // pill: {
      // fill: 'transparent',
      // press: PALETTE.dayLight4,
      // border: PALETTE.dayLight12,
      // },
      // },
      // tertiary: {
      // fill: 'transparent',
      // press: PALETTE.dayLight4,
      // text: PALETTE.night,
      // pill: {
      // fill: 'transparent',
      // border: 'transparent',
      // press: PALETTE.dayLight4,
      // },
      // },
      // disabled: {
      // fill: PALETTE.dayLight4,
      // text: PALETTE.dayLight30,
      // },
      // pill: {
      // fill: 'transparent',
      // press: 'transparent',
      // text: PALETTE.night,
      // outline: 'transparent',
      // selected: {
      // fill: PALETTE.core,
      // press: PALETTE.core,
      // text: PALETTE.day,
      // },
      // disabled: {
      // fill: PALETTE.dayLight4,
      // text: PALETTE.nightLight60,
      // border: PALETTE.dayLight4,
      // },
      // },
      // toggleSwitch: {
      // selected: {
      // fill: PALETTE.coreLight40,
      // fillActive: PALETTE.core,
      // },
      // },
      // filter: {
      // fill: PALETTE.sand,
      // text: PALETTE.night,
      // selected: {
      // fill: PALETTE.core,
      // press: PALETTE.core,
      // text: PALETTE.day,
      // },
      // },
      // switch: {
      // selected: {
      // content: PALETTE.night,
      // fill: PALETTE.dayLight12,
      // },
      // default: {
      // content: PALETTE.nightLight40,
      // fill: PALETTE.day,
      // },
      // },
      // segmentedControl: {
      // sand: {
      // fill: PALETTE.sand,
      // fillActive: PALETTE.night,
      // text: PALETTE.night,
      // textActive: PALETTE.day,
      // },
      // },
      // listItem: {
      // sand: {
      // fill: PALETTE.sand,
      // content: PALETTE.night,
      // icon: PALETTE.dayLight40,
      // },
      // day: {
      // fill: PALETTE.dayLight4,
      // content: PALETTE.night,
      // icon: PALETTE.dayLight40,
      // },
      // night: {
      // fill: PALETTE.nightDark10,
      // content: PALETTE.dayLight10,
      // icon: PALETTE.dayLight30,
      // },
      // success: {
      // fill: PALETTE.limeLight80,
      // content: PALETTE.night,
      // icon: PALETTE.dayLight40,
      // },
      // },
      // delete: {
      // fill: PALETTE.heat,
      // color: PALETTE.day,
      // },
      // },

      // icon: {
      // base: {
      // primary: PALETTE.night,
      // secondary: OLD_PALETTE.greyOpacity90,
      // tertiary: PALETTE.dayLight40,
      // },
      // day: {
      // base: PALETTE.day,
      // light: PALETTE.dayLight20,
      // },
      // night: {
      // light: PALETTE.nightLight30,
      // },
      // core: PALETTE.core,
      // disabled: OLD_PALETTE.greyOpacity30,
      // lightest: PALETTE.nightLight60,
      // circled: {
      // circle1: PALETTE.nightLight90,
      // circle2: PALETTE.nightLight70,
      // circle3: PALETTE.night,
      // },
      // inverse: {
      // base: {
      // primary: OLD_PALETTE.white100,
      // },
      // },
      // notification: {
      // primary: OLD_PALETTE.greySolid50,
      // },
      // },

      // textInput: {
      // active: {
      // text: PALETTE.night,
      // outline: PALETTE.dayLight12,
      // subText: PALETTE.nightLight40,
      // },
      // focused: {
      // text: PALETTE.night,
      // outline: PALETTE.night,
      // subText: PALETTE.nightLight40,
      // },
      // disabled: {
      // text: PALETTE.dayLight30,
      // outline: PALETTE.dayLight12,
      // subText: PALETTE.nightLight40,
      // },
      // },

      // background: {
      // surface: {
      // dayWhite: PALETTE.dayLight8,
      // dayGray: PALETTE.dayLight2,
      // sand: PALETTE.sand,
      // night: PALETTE.night,
      // core: PALETTE.core,
      // },
      // container: {
      // core: PALETTE.core,
      // night: PALETTE.nightLight10,
      // sand: PALETTE.sand,
      // heat: PALETTE.heatLight80,
      // lime: PALETTE.limeLight80,
      // day: PALETTE.day,
      // dayLight: PALETTE.dayLight4,
      // coreLight: PALETTE.coreLight60,
      // sea: PALETTE.seaLight90,
      // sun: PALETTE.sun,
      // },
      // base: {
      // primary: OLD_PALETTE.white100,
      // secondary: OLD_PALETTE.greySolid05,
      // tertiary: OLD_PALETTE.greySolid10,
      // quaternary: OLD_PALETTE.greySolid20,
      // },
      // accent: {
      // primary: OLD_PALETTE.onyx10,
      // secondary: OLD_PALETTE.secondaryAccent10,
      // tertiary: OLD_PALETTE.accent20,
      // quaternary: OLD_PALETTE.accent30,
      // },
      // inverse: {
      // base: {
      // primary: OLD_PALETTE.greySolid100,
      // secondary: OLD_PALETTE.greySolid90,
      // tertiary: OLD_PALETTE.greySolid80,
      // quaternary: OLD_PALETTE.greySolid70,
      // },
      // },
      // notification: {
      // primary: OLD_PALETTE.onyx80,
      // },
      // },

      text: {
        night: {
          base: '#000', // Assuming this is the base color for night
          light: '#111',
          lighter: '#222',
          lightest: '#333',
        },
        // day: {
        // base: PALETTE.day,
        // },
        // core: PALETTE.core,
        // warning: PALETTE.sunDark20,
        // /** @deprecated use night tokens instead of base */
        // base: {
        // /** @deprecated use night tokens instead of base */
        // primary: OLD_PALETTE.greyOpacity100,
        // /** @deprecated use night tokens instead of base */
        // secondary: OLD_PALETTE.greyOpacity70,
        // /** @deprecated use night tokens instead of base */
        // tertiary: OLD_PALETTE.greyOpacity50,
        // },
        // /** @deprecated use night tokens instead of base */
        // placeholder: OLD_PALETTE.greyOpacity60,
        // disabled: OLD_PALETTE.greySolid40,
        // inverse: {
        // base: {
        // primary: OLD_PALETTE.white100,
        // secondary: OLD_PALETTE.white80,
        // tertiary: OLD_PALETTE.white70,
        // },
        // },
      },

      // border: {
      // core: PALETTE.core,
      // day: PALETTE.dayLight12,
      // sea: PALETTE.seaLight70,
      // base: {
      // primary: OLD_PALETTE.greySolid30,
      // secondary: OLD_PALETTE.greySolid20,
      // tertiary: OLD_PALETTE.greySolid70,
      // disabled: OLD_PALETTE.greySolid10,
      // },
      // },

      // label: {
      // fill: {
      // specialOffer: PALETTE.limeLight40,
      // travelExclusive: PALETTE.leafLight40,
      // new: PALETTE.skyLight40,
      // limitedEdition: PALETTE.sunLight40,
      // dutyFree: PALETTE.seaLight60,
      // membersOnly: PALETTE.coreLight40,
      // onlineExclusive: PALETTE.sandDark10,
      // memberPricing: PALETTE.coreLight40,
      // memberExclusive: PALETTE.coreLight80,
      // appExclusive: PALETTE.coreLight80,
      // memberPrice: PALETTE.coreLight80,
      // },
      // text: PALETTE.night,
      // pill: {
      // fill: 'transparent',
      // text: PALETTE.night,
      // },
      // },

      // status: {
      // fill: {
      // canceled: PALETTE.heatLight40,
      // collected: PALETTE.skyLight40,
      // pending: PALETTE.sandDark10,
      // preparing: PALETTE.sunLight40,
      // readyToCollect: PALETTE.limeLight40,
      // refunded: PALETTE.seaLight60,
      // },
      // },

      // ripple: {
      // secondary: rgba(OLD_PALETTE.greyOpacity100, 0.12),
      // },

      // tier: {
      // silver: OLD_PALETTE.silver,
      // gold: OLD_PALETTE.gold,
      // platinum: OLD_PALETTE.platinum,
      // },

      // locationButton: {
      // background: PALETTE.night,
      // content: 'light-content' as StatusBarStyle,
      // },

      // infoMessage: {
      // error: {
      // background: rgba(OLD_PALETTE.warning60, 0.1),
      // border: OLD_PALETTE.warning60,
      // },
      // warning: {
      // background: rgba(OLD_PALETTE.warning60, 0.1),
      // border: OLD_PALETTE.warning60,
      // },
      // alert: {
      // background: OLD_PALETTE.accent10,
      // border: OLD_PALETTE.greyOpacity100,
      // },
      // },

      // contextualAction: {
      // default: {
      // background: PALETTE.dayLight4,
      // },
      // success: {
      // background: PALETTE.limeLight80,
      // },
      // error: {
      // background: PALETTE.heatLight80,
      // },
      // action: {
      // background: PALETTE.sandLight40,
      // },
      // },

      // exclusiveProductCard: {
      // backgroundColor: PALETTE.coreLight80,
      // },

      // palette: OLD_PALETTE,
    },

    radius: {
      small: borderRadius.radius8,
      medium: borderRadius.radius16,
      large: borderRadius.radius32,

      /** @deprecated use small, medium or large */
      zero: borderRadius.radius0,
      /** @deprecated use small, medium or large */
      button: {
        default: borderRadius.radius8,
        segmented: borderRadius.radius16,
        chip: borderRadius.radius24,
      },
      /** @deprecated use small, medium or large */
      menu: borderRadius.radius8,
      /** @deprecated use small, medium or large */
      modal: borderRadius.radius24,
      /** @deprecated use small, medium or large */
      bottomSheet: borderRadius.radius24,
      /** @deprecated use small, medium or large */
      card01: borderRadius.radius8,
      /** @deprecated use small, medium or large */
      card02: borderRadius.radius12,
      /** @deprecated use small, medium or large */
      card03: borderRadius.radius16,
      /** @deprecated use small, medium or large */
      chips: borderRadius.radius8,
      /** @deprecated use small, medium or large */
      container1: borderRadius.radius4,
      /** @deprecated use small, medium or large */
      container2: borderRadius.radius8,
      /** @deprecated use small, medium or large */
      container3: borderRadius.radius12,
      /** @deprecated use small, medium or large */
      container4: borderRadius.radius16,
      /** @deprecated use small, medium or large */
      container5: borderRadius.radius20,
      /** @deprecated use small, medium or large */
      container6: borderRadius.radius32,
      /** @deprecated use small, medium or large */
      outline1: borderRadius.radius4,
      /** @deprecated use small, medium or large */
      outline2: borderRadius.radius8,
      /** @deprecated use small, medium or large */
      stepLine: borderRadius.radius4,
      /** @deprecated use small, medium or large */
      progressBar: borderRadius.radius4,
    },
    buttonUppercase: true,
    elevationLevel,
    elevation: {
      surface: getElevation(elevationLevel.surface),
      divider: getElevation(elevationLevel.divider),
      card: getElevation(elevationLevel.card),
      bottomNavigation: getElevation(elevationLevel.bottomNavigation),
      bottomSheetModal: getElevation(elevationLevel.bottomSheetModal),
      dialog: getElevation(elevationLevel.dialog),
    },
    unit,
    sizes,
    typography: {
      font: fontAndWeight(fontFamilyVariant),
      fontStyle: fontStyle,
      variant: typographyVariants(fontFamilyVariant, fontSize),
    },
    zIndexes,
  };
};

export type Theme = ReturnType<typeof theme>;
