import useIsBrowser from '@docusaurus/useIsBrowser';
import {useCallback, useEffect, useState} from 'react';

export default function useStorage<T>(key: string, initialState: T) {
  const isBrowser = useIsBrowser();
  const [state, setState] = useState<T>(initialState);

  useEffect(() => {
    if (!isBrowser || !key) return;
    const savedState = localStorage.getItem(key);
    if (savedState) {
      try {
        setState(JSON.parse(savedState));
      } catch (_) {
        localStorage.removeItem(key);
      }
    }
  }, [isBrowser, key]);

  const updateState = useCallback(
    (newState: T) => {
      if (key && isBrowser) {
        localStorage.setItem(key, JSON.stringify(newState));
      }
      setState(newState);
    },
    [isBrowser, key],
  );

  return [state, updateState] as const;
}
