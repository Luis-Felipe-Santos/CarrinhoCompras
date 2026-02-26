<script setup>
  import { useCart } from '../../composables/useCart'

  const { close } = useCart()
</script>

<template>
  <div class="d-flex flex-column align-center justify-center h-100">
    <div class="text-center">
      O seu carrinho está vazio.
      <br>
      <v-btn class="mt-2" color="primary" @click.stop.prevent="close()">
        Continuar comprando</v-btn>
    </div>
  </div>
</template>
