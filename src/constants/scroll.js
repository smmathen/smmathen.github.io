/** Fixed ticker (36px) + navbar (56px). Negative so scroll stops below the chrome. */
export const SCROLL_OFFSET = -92;

export const getScrollProps = (reducedMotion) => ({
  smooth: reducedMotion ? false : "easeInOutCubic",
  duration: reducedMotion ? 0 : 900,
  offset: SCROLL_OFFSET,
});
