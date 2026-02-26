<script setup>
  import { useCart } from '../../composables/useCart'
  import { formatPrice } from '../../helpers/helpers'

  const { cart, close, removeProduct, total } = useCart()
</script>

<template>
  <div class="d-flex flex-column h-100">
    <div class="d-flex align-center justify-space-between pa-4">
      <h3>Carrinho de compras</h3>
      <v-btn icon="mdi-close" @click.stop.prevent="close()" />
    </div>

    <div class="h-100 overflow-y-auto">
      <v-list>
        <div v-for="product in cart" :key="product.id">
          <v-list-item>
            <div class="d-flex">
              <div class="bg-white px-2 mr-4">
                <img
                  :alt="product.name"
                  :src="product.image"
                  style="width: 100px"
                >
              </div>

              <div class="d-flex flex-column justify-space-between">
                <div>
                  <h5 class="font-weigth-regular">
                    {{ product.name }}
                  </h5>
                  <div>
                    <strong> {{ formatPrice(product.promotion ?? product.price) }}</strong>
                  </div>
                </div>

                <div class="d-flex align-center justify-space-between mt-4">
                  <div class="w-25">
                    <v-text-field
                      v-model="product.qtd"
                      density="compact"
                      hide-details
                      label="Qtd"
                      min="1"
                      type="number"
                      variant="outlined"
                    />
                  </div>
                  <div>
                    <a href="" @click.stop.prevent="removeProduct(product.id)">Remover</a>
                  </div>
                </div>
              </div>
            </div>
          </v-list-item>
          <v-divider class="my-4" />
        </div>
      </v-list>
    </div>
    <div class="mt-auto">
      <v-divider class="mt-4" />

      <div class="pa-4">
        <div class="d-flex align-center justify-space-between mb-4">
          <div>Total</div>
          <div><strong>{{ formatPrice(total) }}</strong></div>
        </div>

        <v-btn block color="primary" size="large">Finalizar compra</v-btn>
        <div class="text-center mt-2">
          ou
          <a href="" @click.stop.prevent="close()">Continue comprando</a>
        </div>
      </div>
    </div>
  </div>
</template>
