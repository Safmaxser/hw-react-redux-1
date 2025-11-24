import { useEffect, type RefObject } from 'react';

export function useAnimation(
  itemRef: RefObject<HTMLLIElement | null>,
  flagFinding: boolean,
  propertyName: string,
  dep: unknown,
  callBack: () => unknown  
): void {
  useEffect(() => {
    const currentRef = itemRef?.current;
    if (currentRef) {
      if (flagFinding) {
        const handleTransitionEnd = (event: TransitionEvent) => {
          if (event.propertyName === propertyName) {
            callBack();
          }
        };
        currentRef.addEventListener('transitionend', handleTransitionEnd);
        return () => {
          currentRef.removeEventListener('transitionend', handleTransitionEnd);
        };
      }
    }    
  }, [dep, callBack, itemRef, flagFinding, propertyName]);

  return;
}
