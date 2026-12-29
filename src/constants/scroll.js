/** Fixed ticker (36px) + navbar (56px). Negative so scroll stops below the chrome. */
export const SCROLL_OFFSET = -92;

export const getScrollProps = (reducedMotion) => ({
  smooth: !reducedMotion,
  duration: reducedMotion ? 0 : 500,
  offset: SCROLL_OFFSET,
});
