export const BOOK_VIEWPORT_MQ = "(max-width: 767px)";

export function isBookViewport() {
  return (
    typeof window !== "undefined" && window.matchMedia(BOOK_VIEWPORT_MQ).matches
  );
}

export function getBookSectionScrollTop(
  wrapper: HTMLElement,
  section: HTMLElement
) {
  const top =
    section.getBoundingClientRect().top -
    wrapper.getBoundingClientRect().top +
    wrapper.scrollTop;
  return Math.max(0, top);
}

export function scrollBookSection(
  wrapper: HTMLElement,
  section: HTMLElement,
  behavior: ScrollBehavior = "smooth"
) {
  wrapper.scrollTo({
    top: getBookSectionScrollTop(wrapper, section),
    behavior,
  });
}