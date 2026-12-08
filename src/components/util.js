import { useRef } from 'react';

/* Joins class names, skipping anything falsy. */
export function cx(...names) {
  return names.filter(Boolean).join(' ');
}

/* A stable id for pairing labels, hints and controls. */
let uid = 0;
export function useId(prefix = 'sn') {
  const ref = useRef(null);
  if (ref.current === null) { uid += 1; ref.current = `${prefix}-${uid}`; }
  return ref.current;
}
