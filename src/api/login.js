import LCC from 'lightning-container'
import mockup from './mock'
export default {
  dataSetup (callback) {
    if (process.env.NODE_ENV === 'production') {
      LCC.callApex(
        'MINTEL_SignInCustomerController.getDataSetup',
        (result, event) => {
          console.log('result login == ', result)
          if (event.status) {
            callback(result)
          } else if (event.type === 'exception') {
            console.log(event.message + ' : ' + event.where)
          } else {
            console.log('Unknown Error', event)
          }
        },
        { escape: false }
      )
    } else {
      setTimeout(() => callback(mockup.dataSetup()), 100)
    }
  },
  getPersonalInfo (callback, params) {
    if (process.env.NODE_ENV === 'production') {
      console.log('params login == ', params)
      LCC.callApex(
        'MINTEL_SignInCustomerController.getPersonalInfo', params,
        (result, event) => {
          console.log('result login == ', result)
          if (event.status) {
            callback(result)
          } else if (event.type === 'exception') {
            console.log(event.message + ' : ' + event.where)
          } else {
            console.log('Unknown Error', event)
          }
        },
        { escape: false }
      )
    } else {
      setTimeout(() => callback(mockup.getPersonalInfo(params)), 100)
    }
  },
  submitRegister (callback, params) {
    if (process.env.NODE_ENV === 'production') {
      console.log('params login == ', params)
      LCC.callApex(
        'MINTEL_SignInCustomerController.submitRegister', params,
        (result, event) => {
          console.log('result login == ', result)
          if (event.status) {
            callback(result)
          } else if (event.type === 'exception') {
            console.log(event.message + ' : ' + event.where)
          } else {
            console.log('Unknown Error', event)
          }
        },
        { escape: false }
      )
    } else {
      setTimeout(() => callback(mockup.submitRegister()), 100)
    }
  },
  saveUserData (callback, params) {
    if (process.env.NODE_ENV === 'production') {
      console.log('params login == ', params)
      LCC.callApex(
        'MINTEL_SignInCustomerController.saveUserData', params,
        (result, event) => {
          console.log('result login == ', result)
          if (event.status) {
            callback(result)
          } else if (event.type === 'exception') {
            console.log(event.message + ' : ' + event.where)
          } else {
            console.log('Unknown Error', event)
          }
        },
        { escape: false }
      )
    } else {
      setTimeout(() => callback(mockup.save()), 100)
    }
  },
  forgotPassword (callback, params) {
    if (process.env.NODE_ENV === 'production') {
      console.log('params login == ', params)
      LCC.callApex(
        'MINTEL_SignInCustomerController.forgotPassword', params,
        (result, event) => {
          console.log('result login == ', result)
          if (event.status) {
            callback(result)
          } else if (event.type === 'exception') {
            console.log(event.message + ' : ' + event.where)
          } else {
            console.log('Unknown Error', event)
          }
        },
        { escape: false }
      )
    } else {
      setTimeout(() => callback(mockup.save()), 100)
    }
  },
  getPathJs (callback) {
    if (process.env.NODE_ENV === 'production') {
      LCC.callApex(
        'MINTEL_SignInCustomerController.getPathJs',
        (result, event) => {
          console.log('result login == ', result)
          if (event.status) {
            callback(result)
          } else if (event.type === 'exception') {
            console.log(event.message + ' : ' + event.where)
          } else {
            console.log('Unknown Error', event)
          }
        },
        { escape: false }
      )
    } else {
      setTimeout(() => callback(mockup.getPathJs()), 100)
    }
  },
  logout (callback, params) {
    if (process.env.NODE_ENV === 'production') {
      console.log('params login == ', params)
      LCC.callApex(
        'MINTEL_SignInCustomerController.logout',
        (result, event) => {
          console.log('result login == ', result)
          if (event.status) {
            callback(result)
          } else if (event.type === 'exception') {
            console.log(event.message + ' : ' + event.where)
          } else {
            console.log('Unknown Error', event)
          }
        },
        { escape: false }
      )
    } else {
      setTimeout(() => callback(mockup.save()), 100)
    }
  },
  sendMsg (callback, paramMsg) {
    if (process.env.NODE_ENV === 'production') {
      console.log('paramMsg == ', paramMsg)
      LCC.sendMessage(paramMsg)
      // console.log('sendMsgApi', paramMsg)
      callback()
    }
  }
}
