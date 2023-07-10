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
  name: 'app',
  mounted () {
    this.$nextTick(() => {
      window.addEventListener('resize', this.onResize)
    })
  },
  beforeDestroy () {
    window.removeEventListener('resize', this.onResize)
  },
  methods: {
    onResize () {
      this.windowWidth = window.innerWidth
      this.isMobile = this.windowWidth <= 760
    }
  }
}
</script>

<style>
  @import url('../node_modules/@salesforce-ux/design-system/assets/styles/salesforce-lightning-design-system.min.css');
  /* @font-face {
    font-family: 'Sukhumvit';
    src: url('./assets/sukhumvit-set/SukhumvitSet-Medium.ttf');
  }
  @font-face {
    font-family: 'Sukhumvit Semi Bold';
    src: url('./assets/sukhumvit-set/SukhumvitSet-SemiBold.ttf');
  }
  @font-face {
    font-family: 'Sukhumvit Bold';
    src: url('./assets/sukhumvit-set/SukhumvitSet-Bold.ttf');
  } */
  @font-face {
    font-family: 'Poppins';
    src: url('./assets/poppins-set/Poppins-Medium.ttf');
  }
  @font-face {
    font-family: 'Poppins Semi Bold';
    src: url('./assets/poppins-set/Poppins-SemiBold.ttf');
  }
  @font-face {
    font-family: 'Poppins Bold';
    src: url('./assets/poppins-set/Poppins-Bold.ttf');
  }
  #app {
    font-family: 'Sukhumvit', Helvetica, Arial, sans-serif;
    /* -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: #2c3e50; */
    /* font-size: 10px; */
  }
  .header-pc {
    font-size: 30px;
  }
  .topic-pc {
    font-size: 24px;
  }
  .header-mobile {
    font-size: 24px;
  }
  .topic-mobile {
    font-size: 16px;
  }
  .img-logo {
    position: relative;
    margin-left: 15px;
    margin-right: 5px;
    min-width: 110px;
  }
  .main-menu {
    color:white;
    display : flex;
    align-items : center;
  }
  .menu-unselect {
    margin: 14px 15px 10px 0px;
  }
  .menu-unselect:hover {
    cursor: pointer;
    color: cornflowerblue;
    text-decoration: underline;
  }
  .menu-selected {
    margin: 14px 15px 10px 0px;
    color:white;
    text-decoration: underline;
    display : flex;
    align-items : center;
  }
</style>