import type { FC, ReactElement } from 'react';
import { useId } from 'react';

import type { BetSpotLogoProps } from '../types';

export const BetSpotOne: FC<BetSpotLogoProps> = ({ hasMultiplier, multiplierGradientId }): ReactElement => {
  const idPrefix = useId();

  return (
    <>
      <path
        d="M66.14 93a3 3 0 0 0 3 3h11.03a3 3 0 0 0 3-3V47.74a3 3 0 0 0-3-3H63a3 3 0 0 0-3 3v9.86a3 3 0 0 0 3 3h3.14V93Z"
        fill="#000"
      />
      <path
        d="M65.14 95a3 3 0 0 0 3 3h11.03a3 3 0 0 0 3-3V49.74a3 3 0 0 0-3-3H62a3 3 0 0 0-3 3v9.86a3 3 0 0 0 3 3h3.14V95Z"
        fill="#000"
      />
      <path
        d="M62.5 47.74c0-.28.22-.5.5-.5h17.17c.28 0 .5.22.5.5V93a.5.5 0 0 1-.5.5H69.14a.5.5 0 0 1-.5-.5V58.1H63a.5.5 0 0 1-.5-.5v-9.86Z"
        fill={hasMultiplier ? `url(#${idPrefix}-one-a)` : '#FFE9AC'}
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M62.5 47.74c0-.28.22-.5.5-.5h17.17c.28 0 .5.22.5.5V93a.5.5 0 0 1-.5.5H69.14a.5.5 0 0 1-.5-.5V58.1H63a.5.5 0 0 1-.5-.5v-9.86Zm6.64 9.36c.27 0 .5.22.5.5v34.9h10.03V48.24H63.5v8.86h5.64Z"
        fill="#FFF"
      />
      <defs>
        <linearGradient
          id={`${idPrefix}-one-a`}
          x1="74.47"
          y1="48.1"
          x2="83.96"
          y2="93.97"
          gradientUnits="userSpaceOnUse"
          href={`#${multiplierGradientId}`}
        />
      </defs>
    </>
  );
};
