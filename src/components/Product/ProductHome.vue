<script setup>
  import { useAsyncState } from '@vueuse/core'
  import axios from 'axios'
  import ProductEmpty from './ProductEmpty.vue'
  import ProductLoading from './ProductLoading.vue'
  import ProductsList from './ProductsList.vue'

  const { state: products, isLoading } = useAsyncState(
    axios.get('http://localhost:8000/products').then(t => t.data),
    [],
  )
</script>

<template>
  <ProductLoading v-if="isLoading" />
  <ProductEmpty v-else-if="products.length === 0" />
  <ProductsList :products="products" />
</template>
