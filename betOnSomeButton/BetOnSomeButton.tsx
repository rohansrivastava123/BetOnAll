import type { ButtonHTMLAttributes, FC } from 'react';

import { useAudioTrigger } from '@pp/core/src/controllers/audioController/hooks';
import { GameCommunicationBetSender } from '@pp/core/src/controllers/gameCommunication/senders/GameCommunicationBetSender';
import { Logger } from '@pp/core/src/logger/Logger';
import { useModifiers } from '@pp/core/src/styles/hooks/useModifiers';

import { useIsTouchDevice } from '../../../styles/hooks/media';

import styles from './betOnSomeButton.module.css';

const betSender = new GameCommunicationBetSender();

export interface BetOnSomeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  side: 'left' | 'right';
  onClick: () => void;
}

export const BetOnSomeButton: FC<BetOnSomeButtonProps> = ({ side, className = '', onClick, ...rest }) => {
  const audioTrigger = useAudioTrigger();
  const isTouchDevice = useIsTouchDevice();

  const buttonClassName = useModifiers(
    styles,
    'betOnSomeButton',
    {},
    {
      additionalModifiers: [side],
      withBaseClass: true,
    }
  );

  const handleClick = (): void => {
    audioTrigger.play({ name: side === 'left' ? 'betSpotNumber' : 'betSpotBonus' });
    onClick?.();
    Logger.logEvent('click', 'betOnSome', Date.now(), 1, side, false);
    betSender.dispatch('');
  };

  return (
    <button
      className={`${buttonClassName} ${className}`}
      onPointerDown={isTouchDevice ? undefined : handleClick}
      onTouchEnd={isTouchDevice ? handleClick : undefined}
      {...rest}
    >
      <span className={styles.betOnSomeButton__center} />
    </button>
  );
};
