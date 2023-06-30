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
        { value: 'Thailand (+66)', label: 'Thailand (+66)', other: '+66' },
        { value: 'Afghanistan (+93)', label: 'Afghanistan (+93)', other: '+93' },
        { value: 'Albania (+355)', label: 'Albania (+355)', other: '+355' },
        { value: 'Algeria (+213)', label: 'Algeria (+213)', other: '+213' },
        { value: 'American Samoa (+1-684)', label: 'American Samoa (+1-684)', other: 'Samoa -684' },
        { value: 'Andorra (+376)', label: 'Andorra (+376)', other: '+376' },
        { value: 'Angola (+244)', label: 'Angola (+244)', other: '+244' },
        { value: 'Anguilla (+1-264)', label: 'Anguilla (+1-264)', other: '+1-264' },
        { value: 'Antarctica (+672)', label: 'Antarctica (+672)', other: '+672' },
        { value: 'Antigua and Barbuda (+1-268)', label: 'Antigua and Barbuda (+1-268)', other: 'and Barbuda -268' },
        { value: 'Argentina (+54)', label: 'Argentina (+54)', other: '+54' },
        { value: 'Armenia (+374)', label: 'Armenia (+374)', other: '+374' },
        { value: 'Aruba (+297)', label: 'Aruba (+297)', other: '+297' },
        { value: 'Australia (+61)', label: 'Australia (+61)', other: '+61' },
        { value: 'Austria (+43)', label: 'Austria (+43)', other: '+43' },
        { value: 'Azerbaijan (+994)', label: 'Azerbaijan (+994)', other: '+994' },
        { value: 'Bahamas (+1-242)', label: 'Bahamas (+1-242)', other: '+1-242' },
        { value: 'Bahrain (+973)', label: 'Bahrain (+973)', other: '+973' },
        { value: 'Bangladesh (+880)', label: 'Bangladesh (+880)', other: '+880' },
        { value: 'Barbados (+1-246)', label: 'Barbados (+1-246)', other: '+1-246' },
        { value: 'Belarus (+375)', label: 'Belarus (+375)', other: '+375' },
        { value: 'Belgium (+32)', label: 'Belgium (+32)', other: '+32' },
        { value: 'Belize (+501)', label: 'Belize (+501)', other: '+501' },
        { value: 'Benin (+229)', label: 'Benin (+229)', other: '+229' },
        { value: 'Bermuda (+1-441)', label: 'Bermuda (+1-441)', other: '+1-441' },
        { value: 'Bhutan (+975)', label: 'Bhutan (+975)', other: '+975' },
        { value: 'Bolivia (+591)', label: 'Bolivia (+591)', other: '+591' },
        { value: 'Bosnia and Herzegovina (+387)', label: 'Bosnia and Herzegovina (+387)', other: 'and +387' },
        { value: 'Botswana (+267)', label: 'Botswana (+267)', other: '+267' },
        { value: 'Brazil (+55)', label: 'Brazil (+55)', other: '+55' },
        { value: 'British Indian Ocean Territory (+246)', label: 'British Indian Ocean Territory (+246)', other: 'Indian Ocean +246' },
        { value: 'British Virgin Islands (+1-284)', label: 'British Virgin Islands (+1-284)', other: 'Virgin Islands -284' },
        { value: 'Brunei (+673)', label: 'Brunei (+673)', other: '+673' },
        { value: 'Bulgaria (+359)', label: 'Bulgaria (+359)', other: '+359' },
        { value: 'Burkina Faso (+226)', label: 'Burkina Faso (+226)', other: '+226' },
        { value: 'Burundi (+257)', label: 'Burundi (+257)', other: '+257' },
        { value: 'Cambodia (+855)', label: 'Cambodia (+855)', other: '+855' },
        { value: 'Cameroon (+237)', label: 'Cameroon (+237)', other: '+237' },
        { value: 'Canada (+1)', label: 'Canada (+1)', other: '+1' },
        { value: 'Cape Verde (+238)', label: 'Cape Verde (+238)', other: '+238' },
        { value: 'Cayman Islands (+1-345)', label: 'Cayman Islands (+1-345)', other: 'Islands -345' },
        { value: 'Central African Republic (+236)', label: 'Central African Republic (+236)', other: 'African +236' },
        { value: 'Chad (+235)', label: 'Chad (+235)', other: '+235' },
        { value: 'Chile (+56)', label: 'Chile (+56)', other: '+56' },
        { value: 'China (+86)', label: 'China (+86)', other: '+86' },
        { value: 'Christmas Island (+61)', label: 'Christmas Island (+61)', other: '+61' },
        { value: 'Cocos Islands (+61)', label: 'Cocos Islands (+61)', other: '+61' },
        { value: 'Colombia (+57)', label: 'Colombia (+57)', other: '+57' },
        { value: 'Comoros (+269)', label: 'Comoros (+269)', other: '+269' },
        { value: 'Cook Islands (+682)', label: 'Cook Islands (+682)', other: '+682' },
        { value: 'Costa Rica (+506)', label: 'Costa Rica (+506)', other: '+506' },
        { value: 'Croatia (+385)', label: 'Croatia (+385)', other: '+385' },
        { value: 'Cuba (+53)', label: 'Cuba (+53)', other: '+53' },
        { value: 'Curacao (+599)', label: 'Curacao (+599)', other: '+599' },
        { value: 'Cyprus (+357)', label: 'Cyprus (+357)', other: '+357' },
        { value: 'Czech Republic (+420)', label: 'Czech Republic (+420)', other: '+420' },
        { value: 'Democratic Republic of the Congo (+243)', label: 'Democratic Republic of the Congo (+243)', other: 'Republic of the +243' },
        { value: 'Denmark (+45)', label: 'Denmark (+45)', other: '+45' },
        { value: 'Djibouti (+253)', label: 'Djibouti (+253)', other: '+253' },
        { value: 'Dominica (+1-767)', label: 'Dominica (+1-767)', other: '+1-767' },
        { value: 'Dominican Republic (+1-809, +1-829, +1-849)', label: 'Dominican Republic (+1-809, +1-829, +1-849)', other: 'Republic (+1-809, +1-829, -849' },
        { value: 'East Timor (+670)', label: 'East Timor (+670)', other: '+670' },
        { value: 'Ecuador (+593)', label: 'Ecuador (+593)', other: '+593' },
        { value: 'Egypt (+20)', label: 'Egypt (+20)', other: '+20' },
        { value: 'El Salvador (+503)', label: 'El Salvador (+503)', other: '+503' },
        { value: 'Equatorial Guinea (+240)', label: 'Equatorial Guinea (+240)', other: '+240' },
        { value: 'Eritrea (+291)', label: 'Eritrea (+291)', other: '+291' },
        { value: 'Estonia (+372)', label: 'Estonia (+372)', other: '+372' },
        { value: 'Ethiopia (+251)', label: 'Ethiopia (+251)', other: '+251' },
        { value: 'Falkland Islands (+500)', label: 'Falkland Islands (+500)', other: '+500' },
        { value: 'Faroe Islands (+298)', label: 'Faroe Islands (+298)', other: '+298' },
        { value: 'Fiji (+679)', label: 'Fiji (+679)', other: '+679' },
        { value: 'Finland (+358)', label: 'Finland (+358)', other: '+358' },
        { value: 'France (+33)', label: 'France (+33)', other: '+33' },
        { value: 'French Polynesia (+689)', label: 'French Polynesia (+689)', other: '+689' },
        { value: 'Gabon (+241)', label: 'Gabon (+241)', other: '+241' },
        { value: 'Gambia (+220)', label: 'Gambia (+220)', other: '+220' },
        { value: 'Georgia (+995)', label: 'Georgia (+995)', other: '+995' },
        { value: 'Germany (+49)', label: 'Germany (+49)', other: '+49' },
        { value: 'Ghana (+233)', label: 'Ghana (+233)', other: '+233' },
        { value: 'Gibraltar (+350)', label: 'Gibraltar (+350)', other: '+350' },
        { value: 'Greece (+30)', label: 'Greece (+30)', other: '+30' },
        { value: 'Greenland (+299)', label: 'Greenland (+299)', other: '+299' },
        { value: 'Grenada (+1-473)', label: 'Grenada (+1-473)', other: '+1-473' },
        { value: 'Guam (+1-671)', label: 'Guam (+1-671)', other: '+1-671' },
        { value: 'Guatemala (+502)', label: 'Guatemala (+502)', other: '+502' },
        { value: 'Guernsey (+44-1481)', label: 'Guernsey (+44-1481)', other: '+44-1481' },
        { value: 'Guinea (+224)', label: 'Guinea (+224)', other: '+224' },
        { value: 'Guinea-Bissau (+245)', label: 'Guinea-Bissau (+245)', other: '-+245' },
        { value: 'Guyana (+592)', label: 'Guyana (+592)', other: '+592' },
        { value: 'Haiti (+509)', label: 'Haiti (+509)', other: '+509' },
        { value: 'Honduras (+504)', label: 'Honduras (+504)', other: '+504' },
        { value: 'Hong Kong (+852)', label: 'Hong Kong (+852)', other: '+852' },
        { value: 'Hungary (+36)', label: 'Hungary (+36)', other: '+36' },
        { value: 'Iceland (+354)', label: 'Iceland (+354)', other: '+354' }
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
        { value: 'Burkina Faso', label: 'Burkina Faso' },
        { value: 'Thailand', label: 'Thailand' }
      ],
      ddlGender: [
        { value: 'Male', label: 'Male' },
        { value: 'Female', label: 'Female' },
        { value: 'Other', label: 'Other' }
      ],
      ddlLanguage: [
        { value: 'THAI', label: 'THAI' },
        { value: 'ENGLISH', label: 'ENGLISH' }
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
        First_Name__c: 'หหหggg',
        Middle_Name__c: 'F',
        Last_Name__c: '',
        Country_Code__c: '',
        MobilePhone: '9111111111',
        Email: '1@1.1',
        Nationality__c: '',
        Gender__c: 'Other',
        Dateofbirth_DD__c: '01',
        Dateofbirth_MM__c: '01',
        Dateofbirth_YYYY__c: '',
        Language__c: 'THAI',
        ROP_Number__c: '12345',
        DOB__c: '01/01/2001',
        Account__c: '123456654',
        Flg_Register__c: false,
        Parent_DOB_DD__c: '',
        Parent_DOB_MM__c: '',
        Parent_DOB_YY__c: '',
        Parent_Country_Code__c: ''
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
