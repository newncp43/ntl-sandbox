<template>
  <div name="tg-personal-information">
    <v-overlay :value="overlay">
      <v-progress-circular :size="70" :width="5" indeterminate color="#e6e6fa"></v-progress-circular>
    </v-overlay>
    <v-footer color="#380e62" padless min-height="50">
      <div class="header-main-menu">
        <img src="../assets/thaiair.jpg" width="83" style="margin-right:15px;" />
        <label class="main-menu" @click="gotoKMInfo">FAQs</label>
        <label class="menu-selected">Personal Information</label>
      </div>
      <label class="log-in-out" @click="clickLogout">Logout</label>
    </v-footer>
    <!-- <div class="topnav">
      <a href="#home" class="active">Logo</a>
      <div id="myLinks">
        <a href="#news">News</a>
        <a href="#contact">Contact</a>
        <a href="#about">About</a>
      </div>
      <a href="javascript:void(0);" class="icon" @click="activeMobileMenu">
        <i class="fa fa-bars"></i>
      </a>
    </div> -->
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
            <combobox-std
              v-model="inputData.Title"
              v-validate="'required'"
              data-vv-as="Title"
              data-vv-value-path="inputValue"
              name="Title"
              :options="ddlData.ddlTitle"
              required
              :error="errors.has('Title')"
            >
              <template #error>
                <span>{{ errors.first('Title') }}</span>
              </template>
            </combobox-std>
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
              @keypress="onlyGeneralChar"
              @keyup="onKeyupMidName"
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
          <div class="col-md-5 col-sm-8 padding-b0">
            <combobox-std
              v-model="inputData.Nationality__c"
              v-validate="'required'"
              data-vv-as="Nationality"
              data-vv-value-path="inputValue"
              name="Nationality__c"
              :options="ddlData.ddlNationality"
              required
              :error="errors.has('Nationality__c')">
              <template #error>
                <span>{{ errors.first('Nationality__c') }}</span>
              </template>
            </combobox-std>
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
          <div class="col-md-5 col-sm-8 padding-b0">
            <div class="row">
              <div class="col-sm-5">
                <combobox-std
                  v-model="inputData.Country_Code__c"
                  v-validate="'required'"
                  data-vv-as="Country Code"
                  data-vv-value-path="inputValue"
                  name="Country_Code__c"
                  :options="ddlData.ddlCountry"
                  placeholder="Country Code"
                  :showOther="true"
                  required
                  customStyle="text-align: center;"
                  :error="errors.has('Country_Code__c')"
                  class="country-code-select">
                  <template #error>
                    <span>{{ errors.first('Country_Code__c') }}</span>
                  </template>
                </combobox-std>
              </div>

              <div class="col-sm-7">
                <v-text-field
                  v-model="inputData.MobilePhone"
                  :rules="MobilePhoneRule"
                  @keypress="onlyNumber"
                  placeholder="Ex. 099988xxxx"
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
            Title/Salutation<span style="color: red">*</span>
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <combobox-std v-model="inputData.Title" v-validate="'required'" data-vv-as="Title"
              data-vv-value-path="inputValue" name="Title" :options="ddlData.ddlTitle" required
              :error="errors.has( 'Title' )">
              <template #error>
                <span>{{ errors.first( 'Title' ) }}</span>
              </template>
            </combobox-std>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            First Name<span style="color: red">*</span>
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-text-field v-model="inputData.First_Name__c" :rules="FirstnameRules" label="First Name (as in Passport)"
              placeholder="First Name (as in Passport)" @keypress="onlyGeneralChar" @keyup="onKeyupFirstName" dense
              outlined required></v-text-field>
          </div>
          <div class="col-md-2 col-sm-4 padding-b0">Middle Name</div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-text-field v-model="inputData.Middle_Name__c" @keypress="onlyGeneralChar" @keyup="onKeyupMidName" dense
              outlined></v-text-field>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            Last Name<span style="color: red">*</span>
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-text-field v-model="inputData.Last_Name__c" :rules="LastnameRules" label="Last Name (as in Passport)"
              placeholder="Last Name (as in Passport)" @keypress="onlyGeneralChar" @keyup="onKeyupLastName" dense outlined
              required></v-text-field>
          </div>
          <div class="col-md-2 col-sm-4 padding-b0">
            Date of Birth<span style="color: red">*</span>
          </div>
          <div class="col-md-5 col-sm-8 padding-b0 date-of-birth-contain">
            <div class="row">
              <div class="col-3">
                <combobox-std v-model="inputData.Dateofbirth_DD__c" v-validate="'required'" data-vv-as="Date of Birth"
                  data-vv-value-path="inputValue" name="Dateofbirth_DD__c" :options="ddlDBDay" placeholder="Day" required
                  :error="errors.has( 'Dateofbirth_DD__c' )" customStyle="text-align: center;" class="date-birth-select">
                </combobox-std>
              </div>
              <div class="col-5">
                <combobox-std v-model="inputData.Dateofbirth_MM__c" v-validate="'required'" data-vv-as="Date of Birth"
                  data-vv-value-path="inputValue" name="Dateofbirth_MM__c" :options="fixDdl.month" placeholder="Month"
                  required :error="errors.has( 'Dateofbirth_MM__c' )" class="month-birth-select">
                </combobox-std>
              </div>
              <div class="col-4">
                <combobox-std v-model="inputData.Dateofbirth_YYYY__c" v-validate="'required'" data-vv-as="Date of Birth"
                  data-vv-value-path="inputValue" name="Dateofbirth_YYYY__c" :options="ddlDBYear" placeholder="Year"
                  required :rules="[checkIsValidDateOfBirth]" :error="errors.has( 'Dateofbirth_YYYY__c' )"
                  customStyle="text-align: center;" class="date-birth-select">
                </combobox-std>
              </div>
            </div>
            <span style="padding-left:12px; color:red;">{{ errors.first('Dateofbirth_DD__c') || errors.first('Dateofbirth_MM__c') || errors.first('Dateofbirth_YYYY__c') }}</span>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            Language Preferences
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <combobox-std
              v-model="inputData.Language__c"
              name="Language__c"
              :options="ddlData.ddlLanguage"
            />
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            ROP Number
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-text-field
              v-model="inputData.ROP_Number__c"
              maxlength="10"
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
              :label="'Accept'"
              :rules="TermsRules"
              dense outlined :readonly="!acceptTermCond"
              required
            ></v-checkbox>
            <div style="display: inline-block;">Policy Detail : <span class="read-text-policy" @click.stop="clickDetailPolicy()">Click</span></div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">
            Nationality<span style="color: red">*</span>
          </div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <combobox-std v-model="inputData.Nationality__c" v-validate="'required'" data-vv-as="Nationality"
              data-vv-value-path="inputValue" name="Nationality__c" :options="ddlData.ddlNationality" required
              :error="errors.has( 'Nationality__c' )">
              <template #error>
                <span>{{ errors.first( 'Nationality__c' ) }}</span>
              </template>
            </combobox-std>
          </div>
          <div class="col-md-2 col-sm-4 padding-b0">
            Mobile Number<span style="color: red">*</span>
          </div>
          <div class="col-md-5 col-sm-8 padding-b0">
            <div class="row">
              <div class="col-sm-5">
                <combobox-std v-model="inputData.Country_Code__c" v-validate="'required'" data-vv-as="Country Code"
                  data-vv-value-path="inputValue" name="Country_Code__c" :options="ddlData.ddlCountry"
                  placeholder="Country Code" :showOther="true" required customStyle="text-align: center;"
                  :error="errors.has( 'Country_Code__c' )" class="country-code-select">
                  <template #error>
                    <span>{{ errors.first( 'Country_Code__c' ) }}</span>
                  </template>
                </combobox-std>
              </div>
              <div class="col-sm-7">
                <v-text-field v-model="inputData.MobilePhone" :rules="MobilePhoneRule" @keypress="onlyNumber"
                  placeholder="099988xxxx" maxlength="10" inputmode="decimal" dense outlined required />
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">Gender</div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <combobox-std v-model="inputData.Gender__c" name="Gender__c" :options="ddlData.ddlGender" />
          </div>
          <div class="col-md-2 col-sm-4 padding-b0">Home/Office Number</div>
          <div class="col-sm-2">
            <v-text-field v-model="inputData.Home_Office_Number__c" dense outlined @keypress="onlyNumber"
              required></v-text-field>
          </div>
          <div class="col-sm-1"><b>Ext.</b></div>
          <div class="col-sm-2">
            <v-text-field v-model="inputData.Ext__c" dense outlined @keypress="onlySpaceCommaDash"
              required></v-text-field>
          </div>
        </div>
        <div class="row">
          <div class="col-md-2 col-sm-4 padding-b0">ROP Number</div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <v-text-field v-model="inputData.ROP_Number__c" maxlength="10" placeholder="AB12345"
              @keypress="onKeypressROPNumber" @keyup="onKeyupROPNumber" dense outlined required></v-text-field>
          </div>
          <div class="col-md-2 col-sm-4 padding-b0">Language Preferences</div>
          <div class="col-md-3 col-sm-8 padding-b0">
            <combobox-std v-model="inputData.Language__c" name="Language__c" :options="ddlData.ddlLanguage" />
          </div>
        </div>
        <div class="row" v-if="isAgeInRange">
          <div class="col-md-12 bordered-fieldset">
            <div class="row">
              <div class="col-md-3 col-sm-8 padding-b0 topic-family">
                <span>
                  <b>Family Contact</b>
                </span>
              </div>
            </div>
            <div class="row">
              <div class="col-md-2 col-sm-4 padding-b0">
                First Name <span style="color: red">*</span>
              </div>
              <div class="col-md-3 col-sm-8 padding-b0">
                <v-text-field v-model="inputData.Parent_First_Name__c" :rules="FirstnameRules"
                  label="First Name (as in Passport)" placeholder="First Name (as in Passport)"
                  @keypress="onlyGeneralChar" @keyup="onKeyupParentFirstName" dense outlined required></v-text-field>
              </div>
              <div class="col-md-2 col-sm-4 padding-b0">
                Last Name <span style="color: red">*</span>
              </div>
              <div class="col-md-3 col-sm-8 padding-b0">
                <v-text-field v-model="inputData.Parent_Last_Name__c" :rules="LastnameRules"
                  label="Last Name (as in Passport)" placeholder="Last Name (as in Passport)" @keypress="onlyGeneralChar"
                  @keyup="onKeyupParentLastName" dense outlined required></v-text-field>
              </div>
            </div>
            <div class="row">
              <div class="col-md-2 col-sm-4 padding-b0">
                Email<span style="color: red">*</span>
              </div>
              <div class="col-md-3 col-sm-8 padding-b0">
                <v-text-field v-model="inputData.Parent_Email__c" :rules="emailRules" label="Email (Your Family)"
                  placeholder="example@newtg.com" dense outlined required></v-text-field>
                <!-- :disabled="disabledHasId" -->
              </div>
              <div class="col-md-2 col-sm-4 padding-b0">
                Mobile Number<span style="color: red">*</span>
              </div>
              <div class="col-md-5 col-sm-8 padding-b0">
                <div class="row">
                  <div class="col-sm-5">
                    <combobox-std v-model="inputData.Parent_Country_Code__c" v-validate="'required'"
                      data-vv-as="Country Code" data-vv-value-path="inputValue" name="Parent_Country_Code__c"
                      :options="ddlData.ddlCountry" placeholder="Country Code" :showOther="true" required
                      customStyle="text-align: center;" :error="errors.has( 'Parent_Country_Code__c' )"
                      class="country-code-select">
                      <template #error>
                        <span>{{
                          errors.first( 'Parent_Country_Code__c' )
                        }}</span>
                      </template>
                    </combobox-std>
                  </div>
                  <div class="col-sm-7">
                    <v-text-field v-model="inputData.Parent_Mobile_Number__c" :rules="MobilePhoneRule"
                      @keypress="onlyNumber" placeholder="099988xxxx" maxlength="10" inputmode="decimal" dense outlined
                      required />
                  </div>
                </div>
              </div>
            </div>
            <div class="row">
              <div class="col-md-2 col-sm-4 padding-b0">
                Date of Birth<span style="color: red">*</span>
              </div>
              <div class="col-md-5 col-sm-8 padding-b0 date-of-birth-contain">
                <div class="row">
                  <div class="col-3">
                    <combobox-std v-model="inputData.Parent_DOB_DD__c" v-validate="'required'" data-vv-as="Date of Birth"
                      data-vv-value-path="inputValue" name="Parent_DOB_DD__c" :options="ddlDBParentDay" placeholder="Day"
                      required :error="errors.has( 'Parent_DOB_DD__c' )" customStyle="text-align: center;"
                      class="date-birth-select">
                    </combobox-std>
                  </div>
                  <div class="col-5">
                    <combobox-std v-model="inputData.Parent_DOB_MM__c" v-validate="'required'" data-vv-as="Month of Birth"
                      data-vv-value-path="inputValue" name="Parent_DOB_MM__c" :options="fixDdlParent.month"
                      placeholder="Month" required :error="errors.has( 'Parent_DOB_MM__c' )" class="month-birth-select">
                    </combobox-std>
                  </div>
                  <div class="col-4">
                    <combobox-std v-model="inputData.Parent_DOB_YY__c" v-validate="'required'" data-vv-as="Year of Birth"
                      data-vv-value-path="inputValue" name="Parent_DOB_YY__c" :options="ddlDBParentYear"
                      placeholder="Year" required :error="errors.has( 'Parent_DOB_YY__c' )"
                      customStyle="text-align: center; maxHeight: '100px'" class="customDropdown date-birth-select">
                    </combobox-std>
                  </div>
                </div>
                <span style="padding-left: 12px; color: red">{{
                  errors.first( 'Parent_DOB_DD__c' ) ||
                  errors.first( 'Parent_DOB_MM__c' ) ||
                  errors.first( 'Parent_DOB_YY__c' )
                }}</span>
              </div>
            </div>
            <div class="row">
              <div class="col-md-2 col-sm-4 padding-b0">Home/Office Number</div>
              <div class="col-sm-2">
                <v-text-field v-model="inputData.Parent_Home_Office_Number__c" dense outlined @keypress="onlyNumber"
                  required></v-text-field>
              </div>
              <div class="col-sm-1"><b>Ext.</b></div>
              <div class="col-sm-2">
                <v-text-field v-model="inputData.Parent_Ext__c" dense outlined @keypress="onlySpaceCommaDash"
                  required></v-text-field>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <div class="col-md-12" style="padding-top: 0px;">
            <!-- :rules="[v => v === 'true' || '']" -->
            <label><br/><span style="padding-top: 20px;">THAI always treat your personal data carefully. Please see more detail in Royal Orchid Plus and our <a href="https://www.thaiairways.com/en/terms_of_use/privacy_policy.page" target="_blank" @click.stop style="color: #3D1A6E">Privacy Policy</a> and <a href="#" @click.stop="clickDetailPolicy()" style="color: #3D1A6E">Terms and Conditions.</a> However, from time to time THAI would like to send news and promotions to your provided email.</span></label>
            
          </div>
        </div>
        <!-- <div class="row">
          <div class="col-md-12">
            <v-checkbox v-if="!disabledHasId" class="tick-accept"
              :style="acceptTermCond ? 'background-color:#D0F0CD;' : ''" color="success" v-model="acceptTermCond"
              :label="'Accept'" :rules="TermsRules" dense outlined :readonly="!acceptTermCond" required></v-checkbox>
            <div style="display: inline-block">
              Policy Detail : By creating an account, you are agreeing to the
              <span class="read-text-policy" @click.stop="clickDetailPolicy()">privacy policy</span>
              and terms and conditions
            </div>
          </div>
        </div> -->
        <div class="row">
          <div class="col-12">
            <!-- <v-btn @click="cancelRegis()" variant="outlined" class="margin-r20">Cancel</v-btn> -->

            <v-btn :disabled="isAgeLessThanTwoYears" @click="saveBt()" color="info">
              {{ disabledHasId ? 'Update' : 'Register' }}
            </v-btn>
          </div>
        </div>

        <v-dialog v-model="dialog" scrollable persistent max-width="70%">
          <v-card>
            <v-footer color="#380e62" padless height="50">
              <div class="imgLogo">
                <img src="../assets/thaiair.jpg" width="83" />
              </div>
            </v-footer>
            <v-card-title>{{ title }}</v-card-title>
                <!-- <v-divider></v-divider> -->
            <v-card-text v-if="dialog" name="scrollBarTableLookup" @scroll="onScrollTable">
              <!-- <div v-html="ddlData.termsAndConditions" name="tableLookupShowAllResult"></div> -->
              <div v-html="content" name="tableLookupShowAllResult"></div>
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
        <v-dialog v-model="dialogSaveResult" scrollable persistent max-width="50%">
          <v-card>
            <v-footer color="#380e62" padless height="50">
              <div class="imgLogo">
                <img src="../assets/thaiair.jpg" width="83" />
              </div>
            </v-footer>
            <div class="title-dialog">
              {{ saveResult.status ? 'Success!' : 'Error!' }}
            </div>
            <v-card-text>
              {{ saveResult.message }}
            </v-card-text>
            <v-card-actions>
              <v-btn @click.stop="dialogSaveResult = false" variant="tonal">
                Close
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
        <v-dialog v-model="dialogRegisResult" persistent max-width="30%">
          <v-card>
            <v-footer color="#380e62" padless height="50">
              <div class="imgLogo">
                <img src="../assets/thaiair.jpg" width="83" />
              </div>
            </v-footer>
            <div class="title-dialog">
              {{ saveResult.status ? 'Success!' : 'Error!' }}
            </div>
            <v-card-text v-if="saveResult.status">
              Registration Successful.
            </v-card-text>
            <v-card-text v-else>
              {{ saveResult.message }}
            </v-card-text>
            <v-card-actions>
              <v-btn @click.stop="closePopupRegisSuccess()" variant="tonal">
                Close
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-container>
    </v-form>
  </div>
</template>

<style scoped>
  .goback-btn {
    background-color: #fbfbfb !important;
    color: #3D1A6E !important;
    border-color: #3D1A6E !important;
  }
/deep/ .customDropdown .dropdown-scroll .slds-dropdown .slds-dropdown_fluid {
  max-height: 235px;
}

.combobox-height {
  max-height: 200px;
}

.bordered-fieldset {
  border: 1px solid #000000;
  /* Replace #000000 with your desired border color */
}

.imgLogo {
  display: block;
  margin-left: auto;
  margin-right: auto;
}

.header-main-menu {
  position: relative;
  margin-left: 15px;
  margin-right: auto;
}

/* @media only screen and (max-width: 425px) {
    .main-menu {
      display:none;
    }
    .menu-selected {
      display:none;
    }
    .log-in-out {
      display:none;
    }
  } */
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
  .tick-accept {
    display:inline-block;
    background-color: #e0e0e0;
    padding: 9px 15px 5px 15px;
    border-radius: 5px;
  }
  /deep/ .tick-accept .v-messages {
    display: none;
  }
  .margin-r20 {
    margin-right: 20px;
  }
  .padding-b0 {
    padding-bottom: 0px;
  }
  /deep/ .country-code-select .slds-combobox_container .slds-dropdown {
    left: 150px;
  }
  @media only screen and (max-width: 575px) {
    /deep/ .country-code-select .slds-combobox_container .slds-dropdown {
      left: 50%;
    }
  }
  /deep/ .country-code-select .slds-combobox_container .slds-dropdown_fluid {
    min-width: 300px;
  }
  /deep/ .date-birth-select .slds-combobox_container .slds-dropdown_fluid {
    min-width: 4rem;
  }
  /deep/ .month-birth-select .slds-combobox_container .slds-dropdown_fluid {
    min-width: 7rem;
  }
  .menu-selected {
    margin-left:15px;
    margin-right:15px;
    color:white;
    text-decoration: underline;
  }
  .main-menu {
    margin-left:15px;
    margin-right:15px;
    color:white;
  }
  .main-menu:hover {
    cursor: pointer;
    color: cornflowerblue;
    text-decoration: underline;
  }
  .log-in-out {
    margin-left:15px;
    margin-right:15px;
    float:right;
    color:white;
  }
  .log-in-out:hover {
    cursor: pointer;
    color: cornflowerblue;
    text-decoration: underline;
  }
  /* mobile menu */
  .mobile-container {
    max-width: 480px;
    margin: auto;
    background-color: #555;
    height: 500px;
    color: white;
    border-radius: 10px;
  }
}

/deep/ .country-code-select .slds-combobox_container .slds-dropdown_fluid {
  min-width: 300px;
}

/deep/ .date-birth-select .slds-combobox_container .slds-dropdown_fluid {
  min-width: 4rem;
}

/deep/ .month-birth-select .slds-combobox_container .slds-dropdown_fluid {
  min-width: 7rem;
}

.log-in-out {
  margin: 14px 15px 10px 0px;
  color: white;
  align-items: flex-end;
  position: absolute;
  right: 0px;
}

.log-in-out:hover {
  cursor: pointer;
  color: cornflowerblue;
  text-decoration: underline;
}

/* mobile menu */
.mobile-container {
  max-width: 480px;
  margin: auto;
  background-color: #555;
  height: 500px;
  color: white;
  border-radius: 10px;
}

.topnav {
  overflow: hidden;
  background-color: #333;
  position: relative;
}

.topnav #myLinks {
  display: none;
}

.topnav a {
  color: white;
  padding: 14px 16px;
  text-decoration: none;
  font-size: 17px;
  display: block;
}

.topnav a.icon {
  background: black;
  display: block;
  position: absolute;
  right: 0;
  top: 0;
}

.topnav a:hover {
  background-color: #ddd;
  color: black;
}

.active {
  background-color: #04aa6d;
  color: white;
}

/deep/ .date-of-birth-contain .custom-error-msg {
  min-height: 0px;
}

.no-error .v-input__control {
  border-color: initial !important;
}
</style>

<script>
// import { MazPhoneNumberInput } from 'maz-ui'
export default {
  data () {
    return {
      overlay: true,
      fixDdlParent: {
        day: [
          '01',
          '02',
          '03',
          '04',
          '05',
          '06',
          '07',
          '08',
          '09',
          '10',
          '11',
          '12',
          '13',
          '14',
          '15',
          '16',
          '17',
          '18',
          '19',
          '20',
          '21',
          '22',
          '23',
          '24',
          '25',
          '26',
          '27',
          '28',
          '29',
          '30',
          '31'
        ],
        month: [
          { value: '01', label: 'January' },
          { value: '02', label: 'February' },
          { value: '03', label: 'March' },
          { value: '04', label: 'April' },
          { value: '05', label: 'May' },
          { value: '06', label: 'June' },
          { value: '07', label: 'July' },
          { value: '08', label: 'August' },
          { value: '09', label: 'September' },
          { value: '10', label: 'October' },
          { value: '11', label: 'November' },
          { value: '12', label: 'December' }
        ]
      },
      fixDdl: {
        day: [
          '01',
          '02',
          '03',
          '04',
          '05',
          '06',
          '07',
          '08',
          '09',
          '10',
          '11',
          '12',
          '13',
          '14',
          '15',
          '16',
          '17',
          '18',
          '19',
          '20',
          '21',
          '22',
          '23',
          '24',
          '25',
          '26',
          '27',
          '28',
          '29',
          '30',
          '31'
        ],
        month: [
          { value: '01', label: 'January' },
          { value: '02', label: 'February' },
          { value: '03', label: 'March' },
          { value: '04', label: 'April' },
          { value: '05', label: 'May' },
          { value: '06', label: 'June' },
          { value: '07', label: 'July' },
          { value: '08', label: 'August' },
          { value: '09', label: 'September' },
          { value: '10', label: 'October' },
          { value: '11', label: 'November' },
          { value: '12', label: 'December' }
        ]
      },
      valid: true,
      TitleRules: [(v) => !!v || 'Please Enter Your Title'],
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
        (v) => !!v || 'Email is required.',
        (v) => /.+@.+\..+/.test(v) || 'Email must be valid.'
      ],
      BirthdayRules: [(v) => !!v || 'Please Enter Your Birthday'],
      languagehRules: [
        // v => !!v || 'Please Enter Your Language Preferences'
      ],
      NationalRules: [(v) => !!v || 'Please Enter Your National'],
      DateOfBirthRules: [(v) => !!v || 'Please Enter Your Date of Birth'],
      confirmEmailRule: [
        v => !(v !== this.inputData.Email) || 'Emails do not match'
      ],
      // ROPRules: [
      //   v => !!v || 'Please Enter Your ROP Number'
      // ],
      TermsRules: [(v) => !!v || 'Please Accept Your Terms and Conditions'],
      CountryRule: [(v) => !!v || 'Please Enter Your Country'],
      MobilePhoneRule: [
        (v) => !!v || 'Please Enter Your Mobile Number',
        (v) =>
          (v && v.length === 10) ||
          'Length of mobile number should be 10 digit'
      ],
      defaultCountry: 'TH',
      select: null,
      title: 'Terms and Conditions',
      content: 'Membership in THAI Customer ID Program is subject to the following Terms and Conditions. These Terms and Conditions may be revised by THAI at any time.<br/>1. THAI Customer ID Program is open to any person 16 years of age or older who has a mailing address in Thailand or any country which has not prohibited participation in the frequent flyer program.<br/>2. Corporations or other legal entities cannot be enrolled as members.<br/>3. Only one person can be enrolled per THAI Customer ID account.<br/>Membership will be listed under the participant’s full name in English including title (Mr. Mrs. etc.).<br/>The individual’s signature or electronic acceptance of Terms and Conditions is required for enrolment and/or name or address changes. (Documentation of legal name change must be attached).',
      dialog: true,
      dialogSaveResult: false,
      dialogRegisResult: false,
      saveResult: {
        status: '',
        message: ''
      },
      acceptBtnDisableFlg: true,
      acceptTermCond: false,
      confirmEmailError: '',
      userId: '',
      isAgeLessThanTwoYears: false,
      isAgeInRange: false
    }
  },
  mounted () {
    const queryString = window.location.search
    const urlParams = new URLSearchParams(queryString)
    this.userId = urlParams.get('userId')
    console.log('userId', this.userId)
    this.$store.dispatch('getDataSetup').then((res) => {
      console.log('res', res)
      if (res.status) {
        this.$store.dispatch('getPersonalInfo', { userId: this.userId })
      }
      this.overlay = false
    })
    this.$nextTick(() => {
      this.dialog = false
    })
  },
  computed: {
    checkIsValidDateOfBirth () {
      const year = parseInt(this.inputData.Dateofbirth_YYYY__c, 10)
      const currentYear = new Date().getFullYear()
      const age = currentYear - year
      if (age < 2) {
        this.isAgeLessThanTwoYears = true
        this.isAgeInRange = false
        // this.clearData()
      } else if (age >= 2 && age <= 16) {
        this.isAgeLessThanTwoYears = false
        this.isAgeInRange = true
      } else {
        this.isAgeLessThanTwoYears = false
        this.isAgeInRange = false
        // this.clearData()
      }
    },
    inputData () {
      return this.$store.state.formInputData
    },
    ddlData () {
      return this.$store.state.ddlData
    },
    ddlDBParentYear () {
      let currentYear = new Date().getFullYear()
      let leastYear = currentYear - 100
      let years = []
      while (leastYear <= currentYear) {
        years.push((--currentYear).toString())
      }
      return years.map((dm) => {
        return { label: dm, value: dm }
      })
    },
    ddlDBYear () {
      let currentYear = new Date().getFullYear()
      let leastYear = currentYear - 100
      let years = []
      while (leastYear <= currentYear) {
        years.push((--currentYear).toString())
      }
      return years.map((dm) => {
        return { label: dm, value: dm }
      })
    },
    ddlDBDay () {
      let days = this.fixDdl.day
      if (
        typeof this.inputData.Dateofbirth_MM__c !== 'undefined' &&
        this.inputData.Dateofbirth_MM__c !== ''
      ) {
        if (this.inputData.Dateofbirth_MM__c === '02') {
          if (
            typeof this.inputData.Dateofbirth_YYYY__c !== 'undefined' &&
            this.inputData.Dateofbirth_YYYY__c !== ''
          ) {
            if (this.inputData.Dateofbirth_YYYY__c % 4 === 0) {
              days = this.fixDdl.day.slice(0, 29)
            } else {
              days = this.fixDdl.day.slice(0, 28)
            }
          } else {
            days = this.fixDdl.day.slice(0, 28)
          }
        } else if (
          ['04', '06', '09', '11'].indexOf(
            this.inputData.Dateofbirth_MM__c
          ) !== -1
        ) {
          days = this.fixDdl.day.slice(0, 30)
        } else {
          days = this.fixDdl.day
        }
      }
      return days.map((dm) => {
        return { label: dm, value: dm }
      })
    },
    ddlDBParentDay () {
      let days = this.fixDdl.day
      if (
        typeof this.inputData.Parent_DOB_MM__c !== 'undefined' &&
        this.inputData.Parent_DOB_MM__c !== ''
      ) {
        if (this.inputData.Parent_DOB_MM__c === '02') {
          if (
            typeof this.inputData.Parent_DOB_YY__c !== 'undefined' &&
            this.inputData.Parent_DOB_YY__c !== ''
          ) {
            if (this.inputData.Parent_DOB_YY__c % 4 === 0) {
              days = this.fixDdl.day.slice(0, 29)
            } else {
              days = this.fixDdl.day.slice(0, 28)
            }
          } else {
            days = this.fixDdl.day.slice(0, 28)
          }
        } else if (
          ['04', '06', '09', '11'].indexOf(
            this.inputData.Parent_DOB_MM__c
          ) !== -1
        ) {
          days = this.fixDdl.day.slice(0, 30)
        } else {
          days = this.fixDdl.day
        }
      }
      return days.map((dm) => {
        return { label: dm, value: dm }
      })
    },
    disabledHasId () {
      return this.inputData.Id !== '' && this.inputData.Flg_Register__c
    },
    acceptBtnDisabled () {
      return !this.acceptBtnDisableFlg && !this.acceptTermCond
    }
  },
  watch: {
    'inputData.Dateofbirth_MM__c' (newVal) {
      if (
        ['04', '06', '09', '11'].indexOf(newVal) !== -1 &&
        this.inputData.Dateofbirth_DD__c === '31'
      ) {
        this.inputData.Dateofbirth_DD__c = '30'
      } else if (
        newVal === '02' &&
        ['29', '30', '31'].indexOf(this.inputData.Dateofbirth_DD__c) !== -1
      ) {
        if (
          typeof this.inputData.Dateofbirth_YYYY__c !== 'undefined' &&
          this.inputData.Dateofbirth_YYYY__c !== ''
        ) {
          if (this.inputData.Dateofbirth_YYYY__c % 4 === 0) {
            this.inputData.Dateofbirth_DD__c = '29'
          } else {
            this.inputData.Dateofbirth_DD__c = '28'
          }
        } else {
          this.inputData.Dateofbirth_DD__c = '28'
        }
      }
    },
    'inputData.Parent_DOB_MM__c' (newVal) {
      if (
        ['04', '06', '09', '11'].indexOf(newVal) !== -1 &&
        this.inputData.Parent_DOB_DD__c === '31'
      ) {
        this.inputData.Parent_DOB_DD__c = '30'
      } else if (
        newVal === '02' &&
        ['29', '30', '31'].indexOf(this.inputData.Parent_DOB_DD__c) !== -1
      ) {
        if (
          typeof this.inputData.Parent_DOB_YY__c !== 'undefined' &&
          this.inputData.Parent_DOB_YY__c !== ''
        ) {
          if (this.inputData.Parent_DOB_YY__c % 4 === 0) {
            this.inputData.Parent_DOB_DD__c = '29'
          } else {
            this.inputData.Parent_DOB_DD__c = '28'
          }
        } else {
          this.inputData.Parent_DOB_DD__c = '28'
        }
      }
    },
    'inputData.Dateofbirth_YYYY__c' (newVal) {
      if (
        this.inputData.Dateofbirth_MM__c === '02' &&
        this.inputData.Dateofbirth_DD__c === '29'
      ) {
        if (typeof newVal !== 'undefined' && newVal !== '') {
          if (newVal % 4 === 0) {
            this.inputData.Dateofbirth_DD__c = '29'
          } else {
            this.inputData.Dateofbirth_DD__c = '28'
          }
        } else {
          this.inputData.Dateofbirth_DD__c = '28'
        }
      }
    }
  },
  methods: {
    clearData () {
      this.inputData.Parent_DOB_DD__c = ''
      this.inputData.Parent_DOB_MM__c = ''
      this.inputData.Parent_DOB_YY__c = ''
      this.inputData.Parent_Country_Code__c = ''
      this.inputData.Parent_First_Name__c = ''
      this.inputData.Parent_Last_Name__c = ''
      this.inputData.Parent_Mobile_Number__c = ''
      this.inputData.Parent_Email__c = ''
      this.inputData.Parent_Home_Office_Number__c = ''
      this.inputData.Parent_Ext__c = ''
    },
    onScrollTable () {
      console.log('onScrollTable')
      let scrollTop = document.getElementsByName('scrollBarTableLookup')[0]
        .scrollTop
      let offsetHeight = document.getElementsByName('scrollBarTableLookup')[0]
        .offsetHeight
      let scrollHeight = document.getElementsByName(
        'tableLookupShowAllResult'
      )[0].scrollHeight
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
      let keyCode = $event.keyCode ? $event.keyCode : $event.which
      if (keyCode < 48 || keyCode > 57) {
        // 46 is dot
        $event.preventDefault()
      }
    },
    onlyGeneralChar ($event) {
      let keyCode = $event.keyCode ? $event.keyCode : $event.which
      if (
        keyCode !== 32 &&
        (keyCode < 65 || keyCode > 90) &&
        (keyCode < 97 || keyCode > 122)
      ) {
        // 46 is dot
        $event.preventDefault()
      }
    },
    onlySpaceCommaDash (event) {
      const keyCode = event.keyCode || event.which
      const key = String.fromCharCode(keyCode)
      // Check if the pressed key is a number, space, comma, or dash
      const allowedCharacters = /^[0-9, -]+$/
      if (!allowedCharacters.test(key)) {
        event.preventDefault()
      }
    },
    onKeyupFirstName () {
      this.inputData.First_Name__c =
        this.inputData.First_Name__c.toUpperCase()
    },
    onKeyupParentFirstName () {
      this.inputData.Parent_First_Name__c =
        this.inputData.Parent_First_Name__c.toUpperCase()
    },
    onKeyupParentLastName () {
      this.inputData.Parent_Last_Name__c =
        this.inputData.Parent_Last_Name__c.toUpperCase()
    },
    onKeyupLastName () {
      this.inputData.Last_Name__c = this.inputData.Last_Name__c.toUpperCase()
    },
    onKeyupMidName () {
      this.inputData.Middle_Name__c =
        this.inputData.Middle_Name__c.toUpperCase()
    },
    saveBt () {
      this.$validator.validateAll()
      if (this.$refs.form.validate()) {
        console.log('validate pass')
        this.$validator.validateAll().then((result) => {
          if (result) {
            console.log(this.inputData)
            this.overlay = true
            this.$store
              .dispatch('saveUserData', this.inputData)
              .then((res) => {
                if (this.disabledHasId) {
                  this.dialogSaveResult = true
                } else {
                  this.dialogRegisResult = true
                }
                if (res.status) {
                  this.$store.dispatch('getPersonalInfo', {
                    userId: this.userId
                  })
                }
                this.saveResult = res
                this.overlay = false
              })
          }
        })
      }
    },
    closePopupRegisSuccess () {
      this.dialogRegisResult = false
    },
    clickDetailPolicy () {
      this.acceptBtnDisableFlg = false
      this.dialog = true
      this.$nextTick(() => {
        this.onScrollTable()
      })
    },
    cancelRegis () {
      this.$router.push({path: 'Register'})
    },
    onKeypressROPNumber ($event) {
      let keyCode = $event.keyCode ? $event.keyCode : $event.which
      if (
        (keyCode < 48 || keyCode > 57) &&
        (keyCode < 65 || keyCode > 90) &&
        (keyCode < 97 || keyCode > 122) &&
        (keyCode < 3585 || keyCode > 3660)
      ) {
        // 46 is dot
        $event.preventDefault()
      }
    },
    onKeyupROPNumber () {
      this.inputData.ROP_Number__c =
        this.inputData.ROP_Number__c.toUpperCase()
    },
    clickLogout () {
      this.$store.dispatch('logout').then((res) => {
        if (res.status) {
          this.$store.dispatch('sendMsg', {
            loginType: 'logout'
          })
        }
      })
    },
    sendMsgLightning (loginType, directUrlLogin = '') {
      this.$store.dispatch('sendMsg', {
        loginType: loginType,
        directUrl: directUrlLogin
      })
    },
    gotoKMInfo () {
      this.sendMsgLightning('kmInfoPage')
    },
    activeMobileMenu () {
      var x = document.getElementById('myLinks')
      if (x.style.display === 'block') {
        x.style.display = 'none'
      } else {
        x.style.display = 'block'
      }
    }
  }
}
</script>
