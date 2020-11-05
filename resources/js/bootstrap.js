/* ====================================================================== *
        VUE, ROUTER, VUETIFY
 * ====================================================================== */  

    window.Vue 		    = require('vue');
    window.Vuetify      = require('vuetify');
    //window.$          = window.jQuery = require('jquery');

    import 'vuetify/dist/vuetify.min.css'

/* ====================================================================== *
        AXIOS AND CSRF SECURITY
 * ====================================================================== */  

    window.axios       = require('axios');

    let token = document.head.querySelector('meta[name="csrf-token"]');

    if (token) {
        window.axios.defaults.headers.common['X-CSRF-TOKEN'] = token.content;
    } else {
        console.error('CSRF token not found: https://laravel.com/docs/csrf#csrf-x-csrf-token');
    }

/* ====================================================================== *
        FOR GLOBAL EVENTS (COMUNICATION BETWEEN COMPONENTS)
 * ====================================================================== */  

    window.Global = new Vue({});

/* ====================================================================== *
        MIXIN
 * ====================================================================== */  

    // Sidebar

    Vue.mixin({
        data : function(){
            return {
                showSidebar : false,
            }
        }
    });

    // Global message

    Vue.mixin({
       	data: function() {
          	return {
           		message_visibility 	: false,
           		message_color 		: '',
           		message_text 		: '',
        	}
       	},
       	methods: {
       		show_message : function(color, text){
                this.message_visibility    	= true;
                this.message_color   		= color;
                this.message_text        	= text;
            },
       	}
    });

    // Block UI
 
    Vue.mixin({
     	data: function() {
          	return {
           		block_ui_visiblity	: false,
        	}
       	},
       	methods: {
       		block_ui : function(){
                this.block_ui_visiblity = true;
            },
            unblock_ui : function(){
                this.block_ui_visiblity = false;
            },
       	}
    });

    // unmask values (like the phone)

    Vue.mixin({
        data: function() {
            return {
                
            }
        },
        methods: {
            unmask : function(maskedValue, mask){

                if(maskedValue == '' || maskedValue == null) return '';
                
                let defaultTokens = ['#', 'X', 'S', 'A', 'a', '!'];
                let unmaskedValue = '';
                let isToken;

                for(let i=0; i<maskedValue.length; i++){
                    isToken = false;
                    for(let j=0; j<defaultTokens.length; j++){
                        if (mask[i] == defaultTokens[j]){
                            isToken = true;
                        }
                    }

                    if (isToken){
                        unmaskedValue += maskedValue[i];
                    }
                }

                return unmaskedValue;

            },
        }

    });
 
/* ====================================================================== *
        FILTERS
 * ====================================================================== */   

    var numeral = require("numeral");

    Vue.filter("number_format", function (value) {
        return numeral(value).format("0,0.00"); // displaying other groupings/separators is possible, look at the docs
    });

     Vue.filter("datetime_format", function (value) {
        return value ? moment(value, 'YYYY-MM-DD HH:mm:ss').format('DD MMMM YYYY [a la(s)] hh:mm a') : '';; // displaying other groupings/separators is possible, look at the docs
    });

     Vue.filter("date_format", function (value) {
        return value ? moment(value, 'YYYY-MM-DD HH:mm:ss').format('DD MMMM YYYY') : '';; // displaying other groupings/separators is possible, look at the docs
    });

    Vue.filter("time_format", function (value) {
        return value ? moment(value, 'YYYY-MM-DD HH:mm:ss').format('hh:mm a') : '';; // displaying other groupings/separators is possible, look at the docs
    });

/* ====================================================================== *
        MOMENT JS
 * ====================================================================== */   

    window.moment = require('moment');

    moment.locale('es');