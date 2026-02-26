<script setup>
  import Cart from './components/Cart/Cart.vue'
  import MainHeader from './components/MainHeader.vue'
  import ProductHome from './components/Product/ProductHome.vue'
  import { useCart } from './composables/useCart'

  const { isOpen } = useCart()

</script>

<template>
  <v-app theme="dark">
    <v-navigation-drawer
      v-model="isOpen"
      location="right"
      temporary
      width="500"
    >
      <Cart />

    </v-navigation-drawer>

    <v-layout>
      <MainHeader />

      <v-main class="mt-6">
        <v-container>
          <ProductHome />
        </v-container>
      </v-main>
    </v-layout>
  </v-app>
</template>
