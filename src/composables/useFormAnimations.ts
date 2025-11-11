import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import { shakeAnimation, fadeInUp, pulseError, successBounce } from '../utils/animations'

export const useFormAnimations = () => {
  const formRef = ref<HTMLElement | null>(null)
  const errorRefs = ref<HTMLElement[]>([])

  onMounted(() => {
    if (formRef.value) {
      // Animate form entrance
      const formElements = formRef.value.querySelectorAll('.form-field')
      gsap.from(formElements, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out'
      })
    }
  })

  const animateError = (element: HTMLElement) => {
    shakeAnimation(element)
    pulseError(element)
  }

  const animateValidationError = (fieldName: string) => {
    const field = document.querySelector(`[name="${fieldName}"]`)
    if (field) {
      const fieldWrapper = field.closest('.form-field')
      if (fieldWrapper) {
        shakeAnimation(fieldWrapper as HTMLElement)
      }
    }
  }

  const animateSuccess = (element: HTMLElement) => {
    successBounce(element)
  }

  const animateFieldFocus = (element: HTMLElement) => {
    gsap.to(element, {
      scale: 1.01,
      duration: 0.2,
      ease: 'power2.out'
    })
  }

  const animateFieldBlur = (element: HTMLElement) => {
    gsap.to(element, {
      scale: 1,
      duration: 0.2,
      ease: 'power2.out'
    })
  }

  const animateButtonLoading = (button: HTMLElement) => {
    gsap.to(button, {
      scale: 0.98,
      duration: 0.1,
      ease: 'power2.out'
    })
  }

  const resetButtonLoading = (button: HTMLElement) => {
    gsap.to(button, {
      scale: 1,
      duration: 0.2,
      ease: 'back.out(2)'
    })
  }

  return {
    formRef,
    errorRefs,
    animateError,
    animateValidationError,
    animateSuccess,
    animateFieldFocus,
    animateFieldBlur,
    animateButtonLoading,
    resetButtonLoading
  }
}