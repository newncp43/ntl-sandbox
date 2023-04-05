import Vue from 'vue'
import Router from 'vue-router'
import PersonalInformation from '@/components/TGPersonalInformation'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      component: PersonalInformation
    }
  ]
})
