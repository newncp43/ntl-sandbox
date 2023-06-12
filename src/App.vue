<template>
  <v-app id="app">
    <main>
      <router-view></router-view>
    </main>
  </v-app>
</template>

<script>
import { Validator } from 'vee-validate'
import { phoneValidate, required } from './assets/veeValidateCustom.js'

Validator.extend('phone', phoneValidate)
Validator.extend('required', required)
export default {
  name: 'app'
}
</script>

<style>
  @import url('../node_modules/@salesforce-ux/design-system/assets/styles/salesforce-lightning-design-system.min.css');
</style>