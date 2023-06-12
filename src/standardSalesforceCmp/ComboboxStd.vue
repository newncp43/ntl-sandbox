<template>
  <div name="combobox-standard">
    <div class="slds-form-element" :class="{ 'slds-has-error': error }">
      <label v-show="label" class="slds-form-element__label"><abbr v-show="required" class="slds-required" title="required">* </abbr>{{label}}</label>
      <div class="slds-form-element__control">
        <div v-click-outside="onClickOutside" class="slds-combobox_container">
          <div class="slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click" :class="{ 'slds-is-open': flgOpen }" aria-expanded="false" aria-haspopup="listbox" role="combobox">
            <div class="slds-combobox__form-element slds-input-has-icon slds-input-has-icon_right" role="none">
              <input v-model="textInputValue" :name="name" :id="unique_id" type="text" :style="customStyle" style="font-size: 16px;"
                     class="slds-input slds-combobox__input" :class="{'slds-input-error' : error}"
                     @click="focusin()" autoComplete="off"
                     role="textbox" :disabled="disabled"
                     :placeholder="textInputValuePlaceholder" />
              <span class="slds-icon_container slds-icon-utility-down slds-input__icon slds-input__icon_right" style="top: 15px; z-index: auto;">
                <i class="fa fa-sort-desc" aria-hidden="true" style="font-size: 16px; color: #706e6a;"></i>
              </span>
            </div>
            <div class="slds-dropdown slds-dropdown_fluid dropdown-scroll" role="listbox" style="max-height: 305px;">
              <ul class="slds-listbox slds-listbox_vertical" style="padding-left: 0px;" role="presentation">
                <li v-for="option in filterOption" role="presentation" class="slds-listbox__item" @click="setValue(option.value)">
                  <div class="slds-listbox__option slds-listbox__option_plain slds-media_small" :class="value === option.value ? 'selected-highlight' : ''" style="display: flex;" role="option">
                    <!-- <span class="slds-media__figure slds-listbox__option-icon">
                      <span class="slds-icon_container slds-icon-utility-check slds-current-color">
                        <i v-if="value === option.value" class="fa fa-check" style="color: #1d78d3;" aria-hidden="true"></i>
                      </span>
                    </span>
                    <span class="slds-media__body">
                      <span class="slds-truncate" :title="option.label">{{option.label}}</span>
                    </span> -->
                    <span class="slds-truncate" :title="option.label">{{option.label}}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="slds-form-element__help custom-error-msg" >
        <slot name="error"/>
      </div>
    </div>
  </div>
</template>
<script>

export default {
  name: 'combobox-standard',
  props: {
    id: String,
    name: String,
    disabled: Boolean,
    error: Boolean,
    inline: Boolean,
    label: String,
    readonly: Boolean,
    required: Boolean,
    value: String,
    helpText: String,
    options: { type: Array, default: [] },
    customStyle: { type: String, default: '' },
    placeholder: String,
    showOther: Boolean
  },
  data () {
    return {
      unique_id: null,
      $_value: this.value,
      flgOpen: false,
      textInputValue: this.getLabelOption(this.value),
      textInputValuePlaceholder: this.placeholder
    }
  },
  mounted () {
    console.log('value combo == ' + this.value)
    this.unique_id = (typeof this.id !== 'undefined' && this.id !== '') ? this.id : this._uid
    this.$nextTick(() => {
      this.$_value = this.value
      this.textInputValue = this.getLabelOption(this.value)
      this.textInputValuePlaceholder = this.placeholder
    })
  },
  computed: {
    filterOption () {
      let textFilter = typeof this.textInputValue !== 'undefined' ? this.textInputValue.toLowerCase() : ''
      return this.options.filter(df => {
        return df.label.toLowerCase().indexOf(textFilter) !== -1
      })
    }
  },
  watch: {
    value (value) {
      this.$data.$_value = value
      this.textInputValue = this.getLabelOption(value)
      this.textInputValuePlaceholder = this.getLabelOption(value)
    }
  },
  methods: {
    getLabelOption (value) {
      let label
      let optionFilter = this.options.filter(df => {
        return df.value === value
      })
      if (optionFilter.length > 0) {
        label = this.showOther ? optionFilter[0].other : optionFilter[0].label
      }
      return label
    },
    focusin () {
      this.textInputValue = ''
      this.flgOpen = !this.flgOpen
      // this.getPositionXY(element)
    },
    onClickOutside () {
      this.textInputValue = this.getLabelOption(this.value || '')
      this.flgOpen = false
    },
    setValue (value) {
      this.$emit('input', value)
      this.$emit('ddlSelected', value)
      this.textInputValue = this.getLabelOption(value)
      this.textInputValuePlaceholder = this.getLabelOption(value)
      this.flgOpen = false
    }
    // getPositionXY () {
    //   const elem = document.getElementById(this.unique_id)
    //   console.log(elem)
    //   const rect = elem.getBoundingClientRect()
    //   // let rect = element.getBoundingClientRect()
    //   console.log('X Coordinates = ' + rect.x + ', ' + 'Y Coordinates = ' + rect.y)
    // }
  }
}
</script>

<style scoped>
  ::placeholder {
      color: #9e9e9e;
  }
  .slds-input-error::placeholder {
      color: red;
  }
  .slds-input {
    min-height: 40px;
    border-color: rgba(0,0,0,.38);
  }
  .slds-input:focus {
    border-color: #1976d2 !important;
    box-shadow: none;
    border: 2px solid;
  }
  .slds-input:hover {
    border-color: black;
    cursor: pointer;
  }
  .slds-input-error {
    border-color: #ff5252;
  }
  .slds-input.slds-input-error:hover {
    border-color: #ff5252;
  }
  .selected-highlight {
    color: #1976d2;
    background-color: #dde9f8;
  }
  .slds-dropdown {
    box-shadow: 0px 5px 10px 0 darkgrey;
    display: inline-block;
    overflow-y: auto;
    overflow-x: hidden;
    contain: content;
  }
  .custom-error-msg {
    padding-left: 12px;
    min-height: 18px;
  }
</style>