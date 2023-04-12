export default {
  dataSetup () {
    return {
      ddlTitle: [
        { label: 'Mr.', value: 'Mr.' },
        { label: 'Ms.', value: 'Ms.' },
        { label: 'Miss', value: 'Miss' },
        { label: 'Mrs.', value: 'Mrs.' },
        { label: 'Mstr.', value: 'Mstr.' }
      ],
      ddlCountry: [
        { value: '93', label: '93' },
        { value: '355', label: '355' },
        { value: '213', label: '213' },
        { value: '1-684', label: '1-684' },
        { value: '376', label: '376' },
        { value: '244', label: '244' },
        { value: '1-264', label: '1-264' }
      ],
      ddlNationality: [
        { value: 'Afghanistan', label: 'Afghanistan' },
        { value: 'Albania', label: 'Albania' },
        { value: 'Algeria', label: 'Algeria' },
        { value: 'American Samoa', label: 'American Samoa' },
        { value: 'Andorra', label: 'Andorra' },
        { value: 'Angola', label: 'Angola' },
        { value: 'Anguilla', label: 'Anguilla' },
        { value: 'Antarctica', label: 'Antarctica' },
        { value: 'Antigua and Barbuda', label: 'Antigua and Barbuda' },
        { value: 'Argentina', label: 'Argentina' },
        { value: 'Armenia', label: 'Armenia' },
        { value: 'Aruba', label: 'Aruba' },
        { value: 'Australia', label: 'Australia' },
        { value: 'Austria', label: 'Austria' },
        { value: 'Azerbaijan', label: 'Azerbaijan' },
        { value: 'Bahamas', label: 'Bahamas' },
        { value: 'Bahrain', label: 'Bahrain' },
        { value: 'Bangladesh', label: 'Bangladesh' },
        { value: 'Barbados', label: 'Barbados' },
        { value: 'Belarus', label: 'Belarus' },
        { value: 'Belgium', label: 'Belgium' },
        { value: 'Belize', label: 'Belize' },
        { value: 'Benin', label: 'Benin' },
        { value: 'Bermuda', label: 'Bermuda' },
        { value: 'Bhutan', label: 'Bhutan' },
        { value: 'Bolivia', label: 'Bolivia' },
        { value: 'Bosnia and Herzegovina', label: 'Bosnia and Herzegovina' },
        { value: 'Botswana', label: 'Botswana' },
        { value: 'Brazil', label: 'Brazil' },
        { value: 'British Indian Ocean Territory', label: 'British Indian Ocean Territory' },
        { value: 'British Virgin Islands', label: 'British Virgin Islands' },
        { value: 'Brunei', label: 'Brunei' },
        { value: 'Bulgaria', label: 'Bulgaria' },
        { value: 'Burkina Faso', label: 'Burkina Faso' }
      ],
      ddlGender: [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' }
      ],
      ddlLanguage: [
        { value: 'TH', label: 'TH' },
        { value: 'EN', label: 'EN' }
      ],
      termsAndConditions: 'Membership in THAI Customer ID Program is subject to the following Terms and Conditions. These Terms and Conditions may be revised by THAI at any time.&lt;br/&gt;\r\n1. THAI Customer ID Program is open to any person 16 years of age or older who has a mailing address in Thailand or any country which has not prohibited participation in the frequent flyer program.&lt;br/&gt;\r\n2. Corporations or other legal entities cannot be enrolled as members.&lt;br/&gt;\r\n3. Only one person can be enrolled per THAI Customer ID account.&lt;br/&gt;\r\nMembership will be listed under the participant’s full name in English including title (Mr. Mrs. etc.).&lt;br/&gt;\r\nThe individual’s signature or electronic acceptance of Terms and Conditions is required for enrolment and/or name or address changes. (Documentation of legal name change must be attached).'
    }
  },
  getPersonalInfo (params) {
    // if (params.password !== '123') {
    //   return {
    //     status: false,
    //     message: 'Incorrect username or password!'
    //   }
    // } else {
    return {
      status: true,
      message: 'Success',
      userData: {
        Id: '1234567890',
        Title: 'Mr.',
        First_Name__c: 'Man',
        Middle_Name__c: 'F',
        Last_Name__c: 'Day',
        Country_Code__c: '213',
        MobilePhone: '9111111111',
        Email: '1@1.1',
        Nationality__c: 'Brunei',
        Gender__c: 'Other',
        Dateofbirth_DD__c: '01',
        Dateofbirth_MM__c: '01',
        Dateofbirth_YYYY__c: '2001',
        Language__c: 'TH',
        ROP_Number__c: '12345',
        DOB__c: '01/01/2001',
        Account__c: '123456654',
        Flg_Register__c: false
      }
    }
    // }
  },
  save () {
    return {
      status: true,
      message: 'Your data has been saved/submitted!'
    }
  },
  submitRegister () {
    return {
      status: true,
      message: 'Dupplicate Email'
    }
  },
  forgotPassword () {
    return {
      status: true,
      message: 'We\'ve sent you an email a link to finish resetting your password. Can\'t find email? Try checking your spam folder.'
    }
  },
  getPathJs () {
    return {
      pathJs: '../plugins/gsiClient.js'
    }
  }
}
