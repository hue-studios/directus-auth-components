import gsap from 'gsap'

export const shakeAnimation = (element: HTMLElement) => {
  gsap.to(element, {
    x: [-10, 10, -10, 10, 0],
    duration: 0.4,
    ease: 'power2.inOut'
  })
}

export const fadeInUp = (element: HTMLElement, delay = 0) => {
  gsap.from(element, {
    y: 20,
    opacity: 0,
    duration: 0.6,
    delay,
    ease: 'power3.out'
  })
}

export const fadeOut = (element: HTMLElement) => {
  return gsap.to(element, {
    opacity: 0,
    duration: 0.3,
    ease: 'power2.out'
  })
}

export const scaleIn = (element: HTMLElement) => {
  gsap.from(element, {
    scale: 0.9,
    opacity: 0,
    duration: 0.4,
    ease: 'back.out(1.7)'
  })
}

export const pulseError = (element: HTMLElement) => {
  gsap.fromTo(element,
    {
      scale: 1,
      backgroundColor: 'rgb(239, 68, 68, 0.1)'
    },
    {
      scale: 1.02,
      backgroundColor: 'rgb(239, 68, 68, 0)',
      duration: 0.6,
      ease: 'power2.out'
    }
  )
}

export const successBounce = (element: HTMLElement) => {
  gsap.fromTo(element,
    { scale: 1 },
    {
      scale: 1.05,
      duration: 0.3,
      ease: 'back.out(3)',
      yoyo: true,
      repeat: 1
    }
  )
}