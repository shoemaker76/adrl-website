import { useEffect } from 'react';

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — A.D.R. Loureiro` : 'A.D.R. Loureiro — Associação Desportiva e Recreativa do Loureiro';
  }, [title]);
}
