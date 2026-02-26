<script setup>
  import { useCart } from '@/composables/useCart'
  import { formatPrice } from '@/helpers/helpers'

  const { addProduct, inCart } = useCart()

  defineProps({
    products: {
      type: Array,
    },
  })
</script>

<template>
  <v-row>
    <v-col
      v-for="product in products"
      :key="product.id"
      cols="12"
      lg="3"
      md="4"
      sm="6"
    >
      <v-card class="border" flat>
        <div class="bg-white px-6 py-2">
          <v-img :alt="product.name" :src="product.image" />
        </div>
        <v-card-text>
          <h4>
            {{ product.name }}
          </h4>

          <div class="my-4">
            <template v-if="product.promotion">
              <div
                class="font-weight-light text-decoration-line-through mb-n2"
              >
                {{ formatPrice(product.price) }}
              </div>
              <div class="text-h5 font-weight-bold">
                {{ formatPrice(product.promotion) }}
              </div>
              <div class="font-weight-light">À vista no PIX</div>
            </template>

            <template v-else>
              <div class="text-h5 font-weight-bold">
                {{ formatPrice(product.price) }}
              </div>
            </template>
          </div>

          <v-btn color="primary" flat @click="addProduct(product)">
            Adicionar
            <template #prepend>
              <v-badge v-if="inCart(product.id)" color="success" dot>
                <v-icon icon="mdi-cart" />
              </v-badge>
              <v-icon v-else icon="mdi-cart" />
            </template>
          </v-btn>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>
