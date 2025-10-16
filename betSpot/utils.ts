import type { MutableRefObject } from 'react';

export const setAnimationClass = (
  node: HTMLElement,
  className: string,
  animationEndTimerRef?: MutableRefObject<number | undefined>
): void => {
  if (node.classList.contains(className)) {
    node.classList.remove(className);
    void node.offsetWidth; // NOSONAR
  }

  node.classList.add(className);

  if (animationEndTimerRef) {
    window.clearTimeout(animationEndTimerRef.current);
    animationEndTimerRef.current = window.setTimeout(() => {
      node.classList.remove(className);
    }, 400);
  }
};
