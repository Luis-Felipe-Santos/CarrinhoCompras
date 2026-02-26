import { useStorage } from '@vueuse/core'
import { computed, ref } from 'vue'

const isOpen = ref(false)
const cart = useStorage('cart', [])

export function useCart () {
  function open () {
    isOpen.value = true
  }

  function close () {
    isOpen.value = false
  }

  function addProduct (product) {
    const index = cart.value.findIndex(o => o.id === product.id)
    if (index === -1) {
      product.qtd = 1
      cart.value.push(product)
    } else {
      const p = cart.value[index]
      p.qtd += 1
    }
  }

  function removeProduct (id) {
    const index = cart.value.findIndex(p => p.id === id)
    if (index !== -1) {
      cart.value.splice(index, 1)
    }
  }

  function inCart (id) {
    return cart.value.some(p => p.id === id)
  }

  const isEmpty = computed(() => cart.value.length === 0)

  const total = computed(() => {
    return cart.value.reduce((total, product) => {
      const finalPrice = product.promotion ?? product.price

      return total + finalPrice * product.qtd
    }, 0)
  })

  return {
    isOpen,
    open,
    close,
    addProduct,
    removeProduct,
    total,
    cart,
    isEmpty,
    inCart,
  }
}
