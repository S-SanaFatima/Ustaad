import { useEffect, useState } from 'react';
import { getLang } from './arabic';

/** True once mounted in the browser when the visitor chose Arabic (false during SSR and hydration). */
export function useIsArabic(): boolean {
  const [isArabic, setIsArabic] = useState(false);
  useEffect(() => {
    if (getLang() === 'ar') setIsArabic(true);
  }, []);
  return isArabic;
}
