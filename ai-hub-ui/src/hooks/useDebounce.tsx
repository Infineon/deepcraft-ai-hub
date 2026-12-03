import { useState, useEffect } from 'react';

//hook to perform debounce values with given delay
const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebounced] = useState(value);

  useEffect(() => {
    const debounceHandler = setTimeout(() => setDebounced(value), delay);

    return () => clearTimeout(debounceHandler);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
