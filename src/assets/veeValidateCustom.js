export const phoneValidate = {
  getMessage (field, args) {
    return 'กรุณาตรวจสอบความถูกต้องของหมายเลขโทรศัพท์ในฟิลด์ Mobile  ตัวอย่างเช่น 09XXXXXXXX (10 หลัก)'
  },
  validate (value, args) {
    return value.length === 10
  }
}

export const required = {
  getMessage (field, args) {
    return 'Please Enter ' + field
  },
  validate (value, args) {
    let ret = true
    if (typeof value !== 'undefined') {
      if (value === '') {
        ret = false
      }
    } else {
      ret = false
    }
    return ret
  }
}
