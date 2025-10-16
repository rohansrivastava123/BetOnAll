import { useMedia } from '@pp/core/src/hooks/useMedia';

export const useIsTallerDevice = (): boolean => {
  return useMedia('(orientation: portrait) and (min-height: 760px) and (max-width: 1023px)');
};

export const useIsTouchDevice = (): boolean => {
  return useMedia(
    '(hover: hover) and (pointer: coarse),' +
      '(hover: none) and (pointer: coarse),' +
      '(hover: hover) and (pointer: none),' +
      '(hover: none) and (pointer: none)'
  );
};
