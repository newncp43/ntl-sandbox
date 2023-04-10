<template>
  <div name="tg-personal-information">
    <v-footer color="#380e62" padless height="50">
      <div class="imgLogo">
        <img src="../assets/thaiair.jpg" width="83" />
      </div>
    </v-footer>
    <div class="header-topic">
      <h2 style="font-size: 30pt;">Personal Information</h2>
    </div>
    <div style="font-size: 30px; text-align:center">Apply for membership with THAI Airways, connect to ROP system, Consent to track information</div>
    <v-form ref="form" v-model="valid" lazy-validation>
      <v-container>
        <h4 style="font-size: 30px; margin-bottom: 30px;">Personal Information</h4>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            Title/Salutation<span style="color: red;">*</span>
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-select
                v-model="inputData.Title"
                :items="ddlData.ddlTitle"
                item-text="label"
                item-value="value"
                label=""
                :rules="TitleRules"
                :menu-props="{ top: false, offsetY: true }"
                dense outlined 
                required
            ></v-select>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            First Name<span style="color: red;">*</span>
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-text-field
              v-model="inputData.First_Name__c"
              :rules="FirstnameRules"
              label="First Name (as Per Passport)"
              placeholder="First Name (as Per Passport)"
              @keypress="onlyGeneralChar"
              @keyup="onKeyupFirstName"
              dense outlined 
              required
            ></v-text-field>
          </div>
          <div class="col-md-2 col-sm-4 padding-b0">
            Middle Name
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-text-field
              v-model="inputData.Middle_Name__c"
              label="Middle Name"
              placeholder="Middle Name"
              @keypress="onlyGeneralChar"
              dense outlined 
            ></v-text-field>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            Last Name<span style="color: red;">*</span>
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-text-field
              v-model="inputData.Last_Name__c"
              :rules="LastnameRules"
              label="Last Name (as Per Passport)"
              placeholder="Last Name (as Per Passport)"
              @keypress="onlyGeneralChar"
              @keyup="onKeyupLastName"
              dense outlined 
              required
            ></v-text-field>
          </div>
          <div class="col-md-2 col-sm-4 padding-b0">
            Nationality<span style="color: red;">*</span>
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-select
              v-model="inputData.Nationality__c"
              :rules="NationalRules"
              :items="ddlData.ddlNationality"
              item-text="label"
              item-value="value"
              label="Nationality"
              dense outlined 
              required
              :menu-props="{ top: false, offsetY: true }"
            />
          </div>
        </div>

        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            Email<span style="color: red;">*</span>
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-text-field
              v-model="inputData.Email"
              :rules="emailRules"
              label="Email"
              placeholder="example@newtg.com"
              dense outlined 
              required
              disabled
              ></v-text-field>
              <!-- :disabled="disabledHasId" -->
          </div>
          <div class="col-md-2 col-sm-4 padding-b0">
            Mobile Number<span style="color: red;">*</span>
          </div>
          <div class="col-md-4 col-sm-8 padding-b0">
            <div class="row">
              <div class="col-4">
                <v-select
                  v-model="inputData.Country_Code__c"
                  :rules="CountryRule"
                  :items="ddlData.ddlCountry"
                  item-text="label"
                  item-value="value"
                  label=""
                  dense outlined 
                  required
                  :menu-props="{ top: false, offsetY: true }"
                />
              </div>

              <div class="col-8">
                <v-text-field
                  v-model="inputData.MobilePhone"
                  :rules="MobilePhoneRule"
                  @keypress="onlyNumber"
                  label=""
                  maxlength="10"
                  inputmode="decimal"
                  dense outlined 
                  required
                />
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            Gender (Optional)
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-select
              v-model="inputData.Gender__c"
              :items="ddlData.ddlGender"
              item-text="label"
              item-value="value"
              label=""
              dense outlined 
              :menu-props="{ top: false, offsetY: true }"
            ></v-select>
          </div>
          <div class="col-md-2 col-sm-4 padding-b0">
            Date of Birth<span style="color: red;">*</span>
          </div>
          <div class="col-md-4 col-sm-8 padding-b0">
            <div class="row">
              <div class="col-4">
                <v-select
                  v-model="inputData.Dateofbirth_DD__c"
                  :rules="DateOfBirthRules"
                  :items="ddlDBDay"
                  label="Date"
                  dense outlined 
                  required
                  :menu-props="{ top: false, offsetY: true }"
                />
              </div>
              <div class="col-4">
                <v-select
                  v-model="inputData.Dateofbirth_MM__c"
                  :rules="DateOfBirthRules"
                  :items="fixDdl.month"
                  label="Month"
                  dense outlined 
                  required
                  :menu-props="{ top: false, offsetY: true }"
                />
              </div>
              <div class="col-4">
                <v-select
                  v-model="inputData.Dateofbirth_YYYY__c"
                  :rules="DateOfBirthRules"
                  :items="ddlDBYear"
                  label="Year"
                  dense outlined 
                  required
                  :menu-props="{ top: false, offsetY: true }"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            Language Preferences
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-select
              v-model="inputData.Language__c"
              :rules="languagehRules"
              label="Language Preferences"
              :items="ddlData.ddlLanguage"
              item-text="label"
              item-value="value"
              dense outlined 
              :menu-props="{ top: false, offsetY: true }"
            ></v-select>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            ROP Number
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-text-field
              v-model="inputData.ROP_Number__c"
              label="ROP Number" maxlength="10"
              placeholder="sample AB12345"
              @keypress="onKeypressROPNumber"
              @keyup="onKeyupROPNumber"
              dense outlined 
              required
            ></v-text-field>
          </div>
        </div>

        <div class="row">
          <div class="col-md-12" >
            <v-checkbox v-if="!disabledHasId" class="tick-accept" :style="acceptTermCond ? 'background-color:#D0F0CD;' : ''"
              color="success"
              v-model="acceptTermCond"
              :label="`Agreement`"
              :rules="TermsRules"
              dense outlined readonly
              required
            ></v-checkbox>
            <div style="display: inline-block;">Policy Detail : <span class="read-text-policy" @click.stop="clickDetailPolicy()">Click</span></div>
          </div>
        </div>
        <div class="row">
          <div class="col-12">
            <!-- <v-btn @click="cancelRegis()" variant="outlined" class="margin-r20">Cancel</v-btn> -->

            <v-btn @click="saveBt()" color="info">Update</v-btn>
          </div>
        </div>

        <v-dialog v-model="dialog" scrollable max-width="70%">
          <v-card>
            <v-footer color="#380e62" padless height="50">
              <div class="imgLogo">
                <img src="../assets/thaiair.jpg" width="83" />
              </div>
            </v-footer>
            <v-card-title>{{ title }}</v-card-title>
                <!-- <v-divider></v-divider> -->
            <v-card-text v-if="dialog" name="scrollBarTableLookup" @scroll="onScrollTable">
              <div v-html="ddlData.termsAndConditions" name="tableLookupShowAllResult"></div>
            </v-card-text>
            <div style="padding:15px;">
              <v-btn @click="btnAccept()" color="primary" @click.stop="dialog = false" :disabled="acceptBtnDisabled" variant="tonal" style="width:400;">
                Accept terms and conditions
              </v-btn>
              <v-btn @click.stop="dialog = false" variant="tonal">
                Go back
              </v-btn>
            </div>
          </v-card>
        </v-dialog>
        <v-dialog v-model="dialogSaveResult" scrollable max-width="50%">
          <v-card>
            <v-footer color="#380e62" padless height="50">
              <div class="imgLogo">
                <img src="../assets/thaiair.jpg" width="83" />
              </div>
            </v-footer>
            <div class="title-dialog">{{saveResult.status ? 'Success!' : 'Error!'}}</div>
            <v-card-text>
              {{saveResult.message}}
            </v-card-text>
            <v-card-actions>
              <v-btn @click.stop="dialogSaveResult = false" variant="tonal"> Close </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
        <v-dialog v-model="dialogRegisResult" max-width="30%">
          <v-card>
            <v-footer color="#380e62" padless height="50">
              <div class="imgLogo">
                <img src="../assets/thaiair.jpg" width="83" />
              </div>
            </v-footer>
            <div class="title-dialog" :style="saveResult.status ? 'display: none' : ''">{{'Error!'}}</div>
            <v-card-text v-if="saveResult.status" style="background-color:#f2f2f2; padding:0px; margin:15px; padding:5px; width:auto;">
              You have completed registarion. Verification link has been sent to <span style="color:blue; text-decoration:underline; ">{{ inputData.Email }}</span> please verify by clicking link in the email.
            </v-card-text>
            <v-card-text v-else>
              {{saveResult.message}}
            </v-card-text>
            <v-card-actions>
              <v-btn @click.stop="closePopupRegisSuccess()" variant="tonal"> Close </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-container>
    </v-form>
  </div>
</template>

<style scoped>
.imgLogo {
  display: block;
  margin-left: auto;
  margin-right: auto;
}

.imgLogo {
  position: relative;
  margin-left: 15px;
  margin-right: auto;
}

.header-topic {
  margin-top: 50px;
  color: #000000;
  text-align: center;
  font-size: 30pt;
}
.read-text-policy {
  text-decoration: underline;
  cursor: pointer;
  color: blue;
}
.title-dialog {
  text-align:center;
  font-size:24px;
  font-weight:bold;
  padding: 15px 0 15px 0;
  color: rgba(0,0,0,.6);
}
/deep/ .v-messages {
  display: none;
}
.tick-accept {
  display:inline-block;
  background-color: #e0e0e0;
  padding: 9px 15px 5px 15px;
  border-radius: 5px;
}
.margin-r20 {
  margin-right: 20px;
}
.padding-b0 {
  padding-bottom: 0px;
}
</style>


<script>
// import { MazPhoneNumberInput } from 'maz-ui'
export default {
  data () {
    return {
      fixDdl: {
        day: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31'],
        month: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12']
      },
      valid: true,
      TitleRules: [
        v => !!v || 'Please Enter Your Title'
      ],
      FirstnameRules: [
        v => !!v || 'Please Enter Your First Name'
      ],
      MiddlenameRules: [
        v => !!v || 'Please Enter Your Middle Name'
      ],
      LastnameRules: [
        v => !!v || 'Please Enter Your Last Name'
      ],
      emailRules: [
        v => !!v || 'Email is required.',
        v => /.+@.+\..+/.test(v) || 'Email must be valid.'
      ],
      BirthdayRules: [
        v => !!v || 'Please Enter Your Birthday'
      ],
      languagehRules: [
        // v => !!v || 'Please Enter Your Language Preferences'
      ],
      NationalRules: [
        v => !!v || 'Please Enter Your National'
      ],
      DateOfBirthRules: [
        v => !!v || 'Please Enter Your Date of Birth'
      ],
      // ROPRules: [
      //   v => !!v || 'Please Enter Your ROP Number'
      // ],
      TermsRules: [
        v => !!v || 'Please Accept Your Terms and Conditions'
      ],
      CountryRule: [
        v => !!v || 'Please Enter Your Country'
      ],
      MobilePhoneRule: [
        v => !!v || 'Please Enter Your Mobile Number',
        v => (v && v.length <= 10 && v.length >= 9) || 'Length of mobile number should be more then 9'
      ],
      defaultCountry: 'TH',
      select: null,
      title: 'Terms and Conditions',
      content: 'Membership in THAI Customer ID Program is subject to the following Terms and Conditions. These Terms and Conditions may be revised by THAI at anytime. 1.THAI Customer ID Program is open to any person 2 years of age or older who has a mailing address in Thailand or any country which has not prohilbited participation in frequent flyer program.',
      dialog: true,
      dialogSaveResult: false,
      dialogRegisResult: false,
      saveResult: {
        status: '',
        message: ''
      },
      acceptBtnDisableFlg: true,
      acceptTermCond: false,
      userId: ''
    }
  },
  mounted () {
    const queryString = window.location.search
    const urlParams = new URLSearchParams(queryString)
    this.userId = urlParams.get('userId')
    console.log('userId', this.userId)
    this.$store.dispatch('getDataSetup')
      .then(res => {
        console.log('res', res)
        if (res.status) {
          this.$store.dispatch('getPersonalInfo', {userId: this.userId})
        }
      })
    this.$nextTick(() => {
      this.dialog = false
    })
  },
  computed: {
    inputData () { return this.$store.state.formInputData },
    ddlData () { return this.$store.state.ddlData },
    ddlDBYear () {
      let currentYear = new Date().getFullYear()
      let leastYear = currentYear - 100
      let years = []
      while (leastYear <= currentYear) {
        years.push((--currentYear).toString())
      }
      return years
    },
    ddlDBDay () {
      let days = this.fixDdl.day
      if (typeof this.inputData.Dateofbirth_MM__c !== 'undefined' && this.inputData.Dateofbirth_MM__c !== '') {
        if (this.inputData.Dateofbirth_MM__c === '02') {
          if (typeof this.inputData.Dateofbirth_YYYY__c !== 'undefined' && this.inputData.Dateofbirth_YYYY__c !== '') {
            if ((this.inputData.Dateofbirth_YYYY__c % 4) === 0) {
              days = this.fixDdl.day.slice(0, 29)
            } else {
              days = this.fixDdl.day.slice(0, 28)
            }
          } else {
            days = this.fixDdl.day.slice(0, 28)
          }
        } else if (['04', '06', '09', '11'].indexOf(this.inputData.Dateofbirth_MM__c) !== -1) {
          days = this.fixDdl.day.slice(0, 30)
        } else {
          days = this.fixDdl.day
        }
      }
      return days
    },
    disabledHasId () {
      return this.inputData.Id !== '' && this.inputData.Flg_Register__c
    },
    acceptBtnDisabled () {
      return !this.acceptBtnDisableFlg && !this.acceptTermCond
    }
  },
  methods: {
    onScrollTable () {
      console.log('onScrollTable')
      let scrollTop = document.getElementsByName('scrollBarTableLookup')[0].scrollTop
      let offsetHeight = document.getElementsByName('scrollBarTableLookup')[0].offsetHeight
      let scrollHeight = document.getElementsByName('tableLookupShowAllResult')[0].scrollHeight
      if (scrollTop + offsetHeight >= scrollHeight) {
        this.acceptBtnDisableFlg = true
      }
    },
    btnAccept () {
      this.acceptTermCond = true
      console.log(this.acceptTermCond)
    },
    onlyNumber ($event) {
    // console.log($event.keyCode);
      let keyCode = ($event.keyCode ? $event.keyCode : $event.which)
      if (keyCode < 48 || keyCode > 57) { // 46 is dot
        $event.preventDefault()
      }
    },
    onlyGeneralChar ($event) {
      let keyCode = ($event.keyCode ? $event.keyCode : $event.which)
      console.log('keyCode', keyCode)
      if ((keyCode < 65 || keyCode > 90) && (keyCode < 97 || keyCode > 122) && (keyCode < 3585 || keyCode > 3660)) { // 46 is dot
        $event.preventDefault()
      }
    },
    backTo () {
      // this.$store.dispatch('clearValue')
      this.$router.push({ path: '/' })
      // this.$store.replaceState(formInputData)
    },
    saveBt () {
      console.log('clicked')
      if (this.$refs.form.validate()) {
        console.log('validate pass')
        // this.$store.dispatch('saveUserData', this.inputData)
        this.$store.dispatch('saveUserData', this.inputData)
          .then(res => {
            if (this.inputData.Id !== '') {
              this.dialogSaveResult = true
            } else {
              if (res.status) {
                this.inputData.Id = res.userId
              }
              this.dialogRegisResult = true
            }
            this.saveResult = res
          })
      }
    },
    closePopupRegisSuccess () {
      this.dialogRegisResult = false
      if (this.saveResult.status) {
        this.backTo()
      }
    },
    clickDetailPolicy () {
      this.acceptBtnDisableFlg = false
      this.dialog = true
      this.$nextTick(() => {
        this.onScrollTable()
      })
    },
    cancelRegis () {
      this.$router.push({ path: 'Register' })
    },
    onKeyupFirstName () {
      this.inputData.First_Name__c = this.inputData.First_Name__c.toUpperCase()
    },
    onKeyupLastName () {
      this.inputData.Last_Name__c = this.inputData.Last_Name__c.toUpperCase()
    },
    onKeypressROPNumber ($event) {
      let keyCode = ($event.keyCode ? $event.keyCode : $event.which)
      if ((keyCode < 48 || keyCode > 57) && (keyCode < 65 || keyCode > 90) && (keyCode < 97 || keyCode > 122) && (keyCode < 3585 || keyCode > 3660)) { // 46 is dot
        $event.preventDefault()
      }
    },
    onKeyupROPNumber () {
      this.inputData.ROP_Number__c = this.inputData.ROP_Number__c.toUpperCase()
    }
  }
}
</script>