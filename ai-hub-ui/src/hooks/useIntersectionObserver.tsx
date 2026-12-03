import { useEffect, useRef, useCallback } from 'react';
import { UseIntersectionObserverProps } from '../utils/interface';

//hook to implement intercetion observer with browser intersection api and optionally enable or disable it
const useIntersectionObserver = ({
  intersectionHandler,
  isActive = true,
  root = null,
  rootMargin = '200px',
  threshold = 0.1,
  isDisabled = false,
}: UseIntersectionObserverProps) => {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const setRef = useCallback((node: HTMLDivElement | null) => {
    loaderRef.current = node;
  }, []);

  useEffect(() => {
    if (isDisabled || !isActive || !loaderRef.current) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          intersectionHandler();
        }
      },
      {
        root,
        rootMargin,
        threshold,
      },
    );

    observerRef.current.observe(loaderRef.current);

    return () => {
      if (observerRef.current && loaderRef.current) {
        observerRef.current.unobserve(loaderRef.current);
      }
    };
  }, [intersectionHandler, isActive, root, rootMargin, threshold, isDisabled]);

  return setRef;
};

export default useIntersectionObserver;
