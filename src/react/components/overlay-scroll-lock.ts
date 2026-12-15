let activeLocks = 0;
let previousBodyOverflow = '';

/** Coordinate nested Modal and Drawer scroll locks without depending on close order. */
export function lockBodyScroll(): () => void {
  if (activeLocks === 0) {
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  activeLocks += 1;

  let released = false;
  return () => {
    if (released) return;
    released = true;
    activeLocks -= 1;
    if (activeLocks === 0) {
      document.body.style.overflow = previousBodyOverflow;
      previousBodyOverflow = '';
    }
  };
}
