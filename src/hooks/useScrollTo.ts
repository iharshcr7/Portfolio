export function useScrollTo() {
  const scrollTo = (y: number) => {
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const scrollToTop = () => scrollTo(0)
  const scrollToBottom = () => scrollTo(document.documentElement.scrollHeight)

  return { scrollTo, scrollToTop, scrollToBottom }
}
