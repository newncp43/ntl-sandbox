// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import router from './router'
import { store } from './store'
import vuetify from '@/plugins/vuetify' // path to vuetify export
import VeeValidate from 'vee-validate'
import ComboboxStd from './standardSalesforceCmp/ComboboxStd.vue'

Vue.component('ComboboxStd', ComboboxStd)
Vue.use(VeeValidate)
Vue.config.productionTip = false
// Vue.prototype.$windowWidth = window.innerWidth
Vue.mixin({
  data: function () {
    return {
      windowWidth: window.innerWidth,
      isMobile: window.innerWidth <= 760
    }
  }
})
/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  vuetify,
  store,
  template: '<App/>',
  components: { App }
})
