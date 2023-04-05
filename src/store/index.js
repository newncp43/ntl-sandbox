import Vue from 'vue'
import Vuex from 'vuex'
import login from '../api/login'

Vue.use(Vuex)
export const store = new Vuex.Store({
  state: {
    ddlData: {
      ddlTitle: [],
      ddlCountry: [],
      ddlNationality: [],
      ddlGender: [],
      ddlLanguage: []
    },
    formInputData: {
      Id: '',
      Title: '',
      First_Name__c: '',
      Middle_Name__c: '',
      Last_Name__c: '',
      Country_Code__c: '',
      MobilePhone: '',
      Email: '',
      Nationality__c: '',
      Gender__c: '',
      Dateofbirth_DD__c: '',
      Dateofbirth_MM__c: '',
      Dateofbirth_YYYY__c: '',
      Language__c: '',
      ROP_Number__c: '',
      DOB__c: ''
    },
    contextPDPA: '',
    pathJs: {
      pathJs: ''
    }
  },
  getters: {},
  mutations: {
    setDataSetup: (state, payload) => {
      state.ddlData = payload
    },
    setFormInputData: (state, payload) => {
      state.formInputData = payload
    }
  },
  actions: {
    getDataSetup: ({commit}) => {
      return new Promise((resolve, reject) => {
        login.dataSetup(result => {
          resolve({status: true})
          console.log('result data setup == ', result)
          commit('setDataSetup', result)
        })
      })
    },
    getPersonalInfo: ({commit}, data) => {
      console.log('data param', data)
      return new Promise((resolve, reject) => {
        login.getPersonalInfo(result => {
          console.log('result getPersonalInfo == ', result)
          resolve(result)
          if (result.status) {
            commit('setFormInputData', result.userData)
          }
        }, data)
      })
    },
    submitRegister: ({state, commit}, data) => {
      console.log('data param', data)
      return new Promise((resolve, reject) => {
        login.submitRegister(result => {
          console.log('result submitRegister == ', result)
          if (result.status) {
            let formInputData = {
              Id: '',
              Title: '',
              First_Name__c: data.First_Name__c,
              Middle_Name__c: '',
              Last_Name__c: data.Last_Name__c,
              Country_Code__c: '',
              MobilePhone: '',
              Email: data.email,
              Nationality__c: '',
              Gender__c: '',
              Dateofbirth_DD__c: '',
              Dateofbirth_MM__c: '',
              Dateofbirth_YYYY__c: '',
              Language__c: '',
              ROP_Number__c: '',
              DOB__c: ''
            }
            // let formInputData = {
            //   Id: '',
            //   Title: 'Mr.',
            //   First_Name__c: data.First_Name__c,
            //   Middle_Name__c: 'xxx',
            //   Last_Name__c: data.Last_Name__c,
            //   Country_Code__c: '93',
            //   MobilePhone: '111111119',
            //   Email: data.email,
            //   Nationality__c: 'Andorra',
            //   Gender__c: 'Male',
            //   Dateofbirth_DD__c: '01',
            //   Dateofbirth_MM__c: '01',
            //   Dateofbirth_YYYY__c: '2000',
            //   Language__c: 'TH',
            //   ROP_Number__c: '123456798',
            //   DOB__c: ''
            // }
            commit('setFormInputData', formInputData)
          }
          resolve(result)
        }, data)
      })
    },
    saveUserData: ({commit}, data) => {
      console.log('data param', data)
      return new Promise((resolve, reject) => {
        login.saveUserData(result => {
          console.log('result saveUserData == ', result)
          resolve(result)
        }, data)
      })
    },
    forgotPassword: ({commit}, data) => {
      console.log('data param', data)
      return new Promise((resolve, reject) => {
        login.forgotPassword(result => {
          console.log('result forgotPassword == ', result)
          resolve(result)
        }, data)
      })
    }
  }
})
