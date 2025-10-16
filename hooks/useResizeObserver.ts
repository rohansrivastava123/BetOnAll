import type { RefObject } from 'react';
import { useEffect, useMemo } from 'react';

export type ResizeObserverTarget = Element | RefObject<Element>;

export const useResizeObserver = (callback: ResizeObserverCallback, targets: ResizeObserverTarget[]): void => {
  const resizeObserver = useMemo(() => new ResizeObserver(callback), [callback]);

  useEffect(() => {
    const elements = targets.reduce<Element[]>((result, target) => {
      if (target instanceof Element) {
        result.push(target);
      } else if (target && target.current instanceof Element) {
        result.push(target.current);
      }
      return result;
    }, []);

    elements.forEach((element) => resizeObserver.observe(element));

    return () => {
      elements.forEach((element) => resizeObserver.unobserve(element));
    };
  }, [resizeObserver, targets]);

  useEffect(() => {
    return () => {
      resizeObserver.disconnect();
    };
  }, [resizeObserver]);
};
