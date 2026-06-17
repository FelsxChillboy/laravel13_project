declare module 'simplelightbox' {
  interface SimpleLightboxOptions {
    sourceAttr?: string
    overlay?: boolean
    spinner?: boolean
    nav?: boolean
    navText?: string[]
    captions?: boolean
    captionSelector?: string
    captionType?: string
    captionsData?: string
    captionPosition?: string
    captionDelay?: number
    close?: boolean
    closeText?: string[]
    showCounter?: boolean
    fileExt?: string | boolean
    animationSpeed?: number
    animationSlide?: boolean
    preloading?: boolean
    enableKeyboard?: boolean
    loop?: boolean
    rel?: string
    docClose?: boolean
    swipeTolerance?: number
    className?: string
    widthRatio?: number
    heightRatio?: number
    scaleImageToRatio?: boolean
    rightToLeft?: boolean
    disableScroll?: boolean
    alertError?: boolean
    alertErrorMessage?: string
    additionalHtml?: string
    history?: boolean
    throttleInterval?: number
    doubleTapZoom?: number
    maxZoom?: number
    htmlClass?: string
    rtl?: boolean
    fixedClass?: string
    fadeSpeed?: number
    uniqueImages?: boolean
    focus?: boolean
  }

  class SimpleLightbox {
    constructor(elements: Element[] | NodeList | string, options?: SimpleLightboxOptions)
    open(): void
    close(): void
    next(): void
    prev(): void
    destroy(): void
    refresh(): void
  }

  export default SimpleLightbox
}
