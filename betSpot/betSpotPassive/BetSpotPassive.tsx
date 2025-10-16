import type { CSSProperties, ForwardRefRenderFunction, PropsWithChildren, ReactElement, RefObject } from 'react';
import { forwardRef, useId, useImperativeHandle, useRef } from 'react';

import { useVisibilityChange } from '@pp/core/src/hooks/useVisibilityChange';
import { useModifiers } from '@pp/core/src/styles/hooks/useModifiers';

import type { BonusBetCodes } from '../../../../config/bets';
import { Bets, BonusBetCodeSet } from '../../../../config/bets';
import { useIsTallerDevice } from '../../../../styles/hooks/media';
import { MultiplierBackgroundPanel } from '../../../bonusElements/multiplierBox/MultiplierBackgroundPanel';
import { BonusText } from '../bonusText/BonusText';
import { BetSpotBoardFive } from '../logos/BetSpotBoardFive';
import { BetSpotBoardThree } from '../logos/BetSpotBoardThree';
import { BetSpotFive } from '../logos/BetSpotFive';
import { BetSpotOne } from '../logos/BetSpotOne';
import { BetSpotTen } from '../logos/BetSpotTen';
import { BetSpotTotemOne } from '../logos/BetSpotTotemOne';
import { BetSpotTotemTwo } from '../logos/BetSpotTotemTwo';
import { BetSpotTwo } from '../logos/BetSpotTwo';
import { PaysText } from '../paysText/PaysText';
import type { BetSpotBorderColor, BetSpotNumPlateColor } from '../types';
import { setAnimationClass } from '../utils';

import styles from './BetSpotPassive.module.css';

const BetSpotComponentMap = {
  [Bets.ONE]: BetSpotOne,
  [Bets.TWO]: BetSpotTwo,
  [Bets.FIVE]: BetSpotFive,
  [Bets.TEN]: BetSpotTen,
  [Bets.TOTEM_ONE]: BetSpotTotemOne,
  [Bets.TOTEM_TWO]: BetSpotTotemTwo,
  [Bets.BOARD_THREE]: BetSpotBoardThree,
  [Bets.BOARD_FIVE]: BetSpotBoardFive,
};

const BetSpotInnerBorderColors: Record<Bets, BetSpotBorderColor> = {
  [Bets.ONE]: { top: '#FFE498', right: '#F7C949', bottom: '#BA8902', left: '#F7C949' },
  [Bets.TWO]: { top: '#FFBF78', right: '#F7953B', bottom: '#B76002', left: '#F7953B' },
  [Bets.FIVE]: { top: '#86DC9C', right: '#35B054', bottom: '#237939', left: '#35B054' },
  [Bets.TEN]: { top: '#B4A6FF', right: '#7B62FC', bottom: '#5E4CB6', left: '#7B62FC' },
  [Bets.TOTEM_ONE]: { top: '#68D1B2', right: '#4EAB8F', bottom: '#244F45', left: '#4EAB8F' },
  [Bets.TOTEM_TWO]: { top: '#4A92EA', right: '#286ABB', bottom: '#0F3C72', left: '#286ABB' },
  [Bets.BOARD_THREE]: { top: '#DA00D1', right: '#B100A0', bottom: '#7C006F', left: '#B100A0' },
  [Bets.BOARD_FIVE]: { top: '#DF1F21', right: '#A10E0F', bottom: '#560909', left: '#A10E0F' },
};

const BetSpotNumPlateColors: Record<Bets, BetSpotNumPlateColor> = {
  [Bets.ONE]: { default: '#F5B400', hover: '#FFD600' },
  [Bets.TWO]: { default: '#E47700', hover: '#FF7A00' },
  [Bets.FIVE]: { default: '#31974B', hover: '#34D35C' },
  [Bets.TEN]: { default: '#6B56D5', hover: '#8773FF' },
  [Bets.TOTEM_ONE]: { default: '#32916F', hover: '#54B894' },
  [Bets.TOTEM_TWO]: { default: '#1856A2', hover: '#2F7EDE' },
  [Bets.BOARD_THREE]: { default: '#950C7F', hover: '#BF17A4' },
  [Bets.BOARD_FIVE]: { default: '#8B0F10', hover: '#CD1011' },
};

const NumberBetSpotInfoDefault = {
  width: '144',
  height: '144',
  outsideBorderPath: 'M144 0H4v4H0v140h140v-4h4V0Z',
  numPlatePath: 'M142 2H6v136h136V2Z',
  borderTopPath: 'M6 2h136l-8 8H14L6 2Z',
  borderRightPath: 'm142 138-8-8V10l8-8v136Z',
  borderBottomPath: 'M142 138H6l8-8h120l8 8Z',
  borderLeftPath: 'm6 2 8 8v120l-8 8V2Z',
  topRightShapePath: 'm134 55 1-46-60 1 58.5.5.5 44.5Z',
  topRightShapeGradientLinkSuffix: 'numberMultiplier',
  bottomLeftShapePath: 'm15.3 130.5 84.7-.5-84.4-1.5L14 68l-.4 61.1L6 137v1h1.5l7.8-7.5Z',
  bottomLeftShapeGradientLinkSuffix: 'numberMultiplier',
};

const NumberBetSpotInfoTaller = {
  width: '170',
  height: '88',
  outsideBorderPath: 'M4 3V0h166v85h-3v3H0V3h4Z',
  numPlatePath: 'M5 1h164v83H5z',
  borderTopPath: 'M5 1h164l-4.7 5H9.7L5 1Z',
  borderRightPath: 'm169 84-5-4.9V6l5-4.9v83Z',
  borderBottomPath: 'M169 84H5l4.2-5H164l5 5Z',
  borderLeftPath: 'm5 1 5 5v73.1L5 84V1Z',
  topRightShapePath: 'm163.7 33.6.6-28.1-36.6.6 35.7.3.3 27.2Z',
  topRightShapeGradientLinkSuffix: 'topRightNumberMultiplier',
  bottomLeftShapePath: 'M9.6 79.8 5.4 84H5v-1.3l3.7-3.8.8-37.9.4 37.5 51.6.5-51.9.8Z',
  bottomLeftShapeGradientLinkSuffix: 'bottomLeftNumberMultiplier',
};

const BonusBetSpotInfoDefault = {
  ...NumberBetSpotInfoDefault,
  borderTopPath: 'M6 2h136l-11 14-27-6H74l-56 2.5L6 2Z',
  borderRightPath: 'm142 138-11-11V16l11-14v136Z',
  borderBottomPath: 'M142 138H6l9.5-7.5L95 135l36-8 11 11Z',
  borderLeftPath: 'm6 2 12 10.5L9 74l1 33.5 5.5 22L6 138V2Z',
  topRightShapePath: 'm131 61 .5-45.5L105 9.4 75 10l30 1 24 8 2 42Z',
  topRightShapeGradientLinkSuffix: 'bonusMultiplier',
  bottomLeftShapePath: 'm10 135.5 5.5-4.5 79.5 4-78.5-6.5-5.5-21L9 74v33l4.5 22.5L6 137v1h1l3-2.5Z',
  bottomLeftShapeGradientLinkSuffix: 'bonusMultiplier',
};

const BonusBetSpotInfoTaller = {
  ...NumberBetSpotInfoTaller,
  borderTopPath: 'M5 1h164l-7 8.5-15.5-5-55-.5L12 7.5 5 1Z',
  borderRightPath: 'm169 84-7-6.7-.5-68.8L169 1v83Z',
  borderBottomPath: 'M169 84H5l5.5-5 52 3.5 49.8-.4L162 77l7 7Z',
  borderLeftPath: 'm5 1 7 6.4L6.7 45l.6 20.5 3.2 13.4L5 84V1Z',
  topRightShapePath: 'm161.5 34 1-26.3L146.3 4l-18.3.4 18.3.6L161 9.9l.5 24.1Z',
  topRightShapeGradientLinkSuffix: 'topRightBonusMultiplier',
  bottomLeftShapePath: 'm7.4 82.6 3.4-2.8 48.6 2.5-48-4-3.3-12.8L6.8 45v20.2l2.8 13.7L5 83.5v.6h.6l1.8-1.5Z',
  bottomLeftShapeGradientLinkSuffix: 'bottomLeftBonusMultiplier',
};

const BonusBetSpotInfoRectangular = {
  ...BonusBetSpotInfoTaller,
  width: '104',
  height: '40',
};

const BetSpotsDevicesInfo = {
  default: {
    number: NumberBetSpotInfoDefault,
    bonus: BonusBetSpotInfoDefault,
  },
  taller: {
    number: NumberBetSpotInfoTaller,
    bonus: BonusBetSpotInfoTaller,
  },
  rectangular: {
    number: NumberBetSpotInfoDefault,
    bonus: BonusBetSpotInfoRectangular,
  },
};

export interface BetSpotPassiveRef {
  onChipDrop: () => void;
}

export interface BetSpotPassiveProps {
  bet: Bets;
  betSpotRef?: RefObject<HTMLDivElement>;
  disabled?: boolean;
  fromHelp?: boolean;
  globalMultiplier?: number;
  hasChip?: boolean;
  isBonusIndicator?: boolean;
  isRectangularBonusIndicator?: boolean;
  isBonusTransition?: boolean;
  isHovered?: boolean;
  isMultiplierAnimated?: boolean;
  isMultiplierPlanted?: boolean;
  multiplier: boolean;
  spotMultiplier?: number;
  winning?: boolean;
}

const BetSpotPassiveInner: ForwardRefRenderFunction<BetSpotPassiveRef, PropsWithChildren<BetSpotPassiveProps>> = (
  {
    bet,
    betSpotRef,
    children,
    disabled,
    fromHelp,
    globalMultiplier,
    hasChip,
    isBonusIndicator,
    isRectangularBonusIndicator,
    isBonusTransition,
    isHovered,
    isMultiplierAnimated,
    isMultiplierPlanted,
    multiplier,
    spotMultiplier,
    winning,
  },
  ref
): ReactElement => {
  const idPrefix = useId();
  const isTallerDevice = useIsTallerDevice();
  const isDocumentVisible = useVisibilityChange();

  const chipDropAnimEndTimerRef = useRef<number>();

  const isBonusBetSpot = BonusBetCodeSet.has(bet);
  const multiplierGradientId = `${idPrefix}-multiplierGradient`;
  const deviceType = isTallerDevice ? 'taller' : 'default';
  const betSpotDeviceType = isRectangularBonusIndicator ? 'rectangular' : deviceType;
  const betSpotType = isBonusBetSpot ? 'bonus' : 'number';
  const betSpotsInfo = BetSpotsDevicesInfo[betSpotDeviceType];
  const betSpotInfo = betSpotsInfo[betSpotType];

  const BetSpotComponent = BetSpotComponentMap[bet];
  const hasMultiplier = !isBonusTransition && multiplier && (isMultiplierAnimated || isMultiplierPlanted || !!fromHelp);
  const isWinning = winning && !isBonusTransition && isDocumentVisible;

  const betSpotClassName = useModifiers(
    styles,
    'betSpot',
    {
      disabled,
      hasChip,
      hasMultiplier,
      isBonusIndicator,
      isRectangularBonusIndicator,
      isHovered,
      isMultiplierAnimated,
      isMultiplierPlanted,
      isWinning,
    },
    {
      additionalModifiers: [bet.toString(), betSpotType],
      withBaseClass: true,
    }
  );

  useImperativeHandle(
    ref,
    () => ({
      onChipDrop(): void {
        if (betSpotRef?.current) {
          setAnimationClass(betSpotRef.current, styles.betSpot_chipDrop, chipDropAnimEndTimerRef);
        }
      },
    }),
    [betSpotRef]
  );

  return (
    <div className={betSpotClassName} ref={betSpotRef}>
      {children}
      <svg
        className={styles.betSpot__svg}
        width={betSpotInfo.width}
        height={betSpotInfo.height}
        viewBox={`0 0 ${betSpotInfo.width} ${betSpotInfo.height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className={styles.betSpot__svgGroup}>
          {betSpotDeviceType === 'rectangular' ? (
            <MultiplierBackgroundPanel betSpot={bet as BonusBetCodes} />
          ) : (
            <>
              <path d={betSpotInfo.outsideBorderPath} fill="#000" />
              <path
                d={betSpotInfo.numPlatePath}
                fill={BetSpotNumPlateColors[bet].default}
                className={styles.betSpot__svgNumPlate}
                style={{ '--betSpotNumPlateHoverColor': BetSpotNumPlateColors[bet].hover } as CSSProperties}
              />
              <path d={betSpotInfo.borderTopPath} fill={BetSpotInnerBorderColors[bet].top} />
              <path d={betSpotInfo.borderRightPath} fill={BetSpotInnerBorderColors[bet].right} />
              <path d={betSpotInfo.borderBottomPath} fill={BetSpotInnerBorderColors[bet].bottom} />
              <path d={betSpotInfo.borderLeftPath} fill={BetSpotInnerBorderColors[bet].left} />
              <path
                d={betSpotInfo.topRightShapePath}
                fill={hasMultiplier ? `url(#${idPrefix}-${betSpotInfo.topRightShapeGradientLinkSuffix})` : '#000'}
              />
              <path
                d={betSpotInfo.bottomLeftShapePath}
                fill={hasMultiplier ? `url(#${idPrefix}-${betSpotInfo.bottomLeftShapeGradientLinkSuffix})` : '#000'}
              />
              {isBonusBetSpot ? (
                <BonusText betCode={bet as BonusBetCodes} />
              ) : (
                <PaysText
                  globalMultiplier={hasMultiplier ? globalMultiplier : undefined}
                  spotMultiplier={spotMultiplier ?? 1}
                />
              )}
            </>
          )}
        </g>
        <g className={styles.betSpot__svgLogo}>
          <BetSpotComponent
            hasMultiplier={!isRectangularBonusIndicator && hasMultiplier}
            isTallerDevice={isTallerDevice}
            multiplierGradientId={multiplierGradientId}
          />
        </g>
        <g className={styles.betSpot__svgGroup}>
          <path
            d={betSpotInfo.outsideBorderPath}
            fill="#000"
            opacity="0.5"
            className={styles.betSpot__svgDisabledMask}
          />
        </g>
        <defs>
          <linearGradient id={multiplierGradientId} gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF3A6" />
            <stop offset="0.3" stopColor="#FFF3A6" />
            <stop offset="0.8" stopColor="#FFD533" />
            <stop offset="1" stopColor="#BD8400" />
          </linearGradient>
          <linearGradient
            id={`${idPrefix}-numberMultiplier`}
            x1="91"
            y1="11.4"
            x2="165.5"
            y2="174.1"
            gradientUnits="userSpaceOnUse"
            href={`#${multiplierGradientId}`}
          />
          <linearGradient
            id={`${idPrefix}-bonusMultiplier`}
            x1="88.6"
            y1="11.7"
            x2="99.7"
            y2="143.9"
            gradientUnits="userSpaceOnUse"
            href={`#${multiplierGradientId}`}
          />
          <linearGradient
            id={`${idPrefix}-topRightNumberMultiplier`}
            x1="137.4"
            y1="7"
            x2="183"
            y2="106.4"
            gradientUnits="userSpaceOnUse"
            href={`#${multiplierGradientId}`}
          />
          <linearGradient
            id={`${idPrefix}-bottomLeftNumberMultiplier`}
            x1="56.1"
            y1="6.2"
            x2="102.5"
            y2="105.4"
            gradientUnits="userSpaceOnUse"
            href={`#${multiplierGradientId}`}
          />
          <linearGradient
            id={`${idPrefix}-topRightBonusMultiplier`}
            x1="150.7"
            x2="166.5"
            y1="4.6"
            y2="44.1"
            gradientUnits="userSpaceOnUse"
            href={`#${multiplierGradientId}`}
          />
          <linearGradient
            id={`${idPrefix}-bottomLeftBonusMultiplier`}
            x1="40.8"
            x2="58.6"
            y1="45.7"
            y2="99.6"
            gradientUnits="userSpaceOnUse"
            href={`#${multiplierGradientId}`}
          />
        </defs>
      </svg>
    </div>
  );
};

BetSpotPassiveInner.displayName = 'BetSpotPassive';

export const BetSpotPassive = forwardRef(BetSpotPassiveInner);
