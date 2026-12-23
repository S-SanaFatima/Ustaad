import { useEffect, useState } from 'react';
import { getLang } from './arabic';

/** True on Arabic (/ar/) pages, in the browser and in the build's Arabic render. */
export function useIsArabic(): boolean {
  const [isArabic, setIsArabic] = useState(() => getLang() === 'ar');
  useEffect(() => {
    if (getLang() === 'ar') setIsArabic(true);
  }, []);
  return isArabic;
}
