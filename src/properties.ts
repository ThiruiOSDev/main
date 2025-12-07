import { Platform } from 'react-native';
import { FlattenSimpleInterpolation } from 'styled-components';
import { css } from 'styled-components/native';
import { Elevation } from './types';

const boxShadowBase = css`
  shadow-color: #000;
  shadow-offset: 0 1px;
`;

const boxShadowIOS = {
  0: css`
    shadow-color: transparent;
    shadow-offset: 0 0;
    shadow-opacity: 0;
  `,
  1: css`
    ${boxShadowBase}
    shadow-opacity: 0.18;
  `,
  2: css`
    ${boxShadowBase}
    shadow-opacity: 0.2;
  `,
  3: css`
    ${boxShadowBase}
    shadow-opacity: 0.22;
  `,
  4: css`
    ${boxShadowBase}
    shadow-opacity: 0.25;
  `,
  5: css`
    ${boxShadowBase}
    shadow-opacity: 0.3;
  `,
};

export function getElevation(
  elevationLevel: Elevation,
): { elevation: string } | FlattenSimpleInterpolation {
  return Platform.OS === 'android'
    ? { elevation: `${elevationLevel}` }
    : boxShadowIOS[elevationLevel];
}
