/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "/";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 3);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/marcas/MarcaList.vue?vue&type=script&lang=js&":
/*!****************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/marcas/MarcaList.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      status: 1,
      marcaList: []
    };
  },
  mounted: function mounted() {
    var _this = this;

    Global.$on('getMarcaList', function () {
      _this.getMarcaList();
    });
  },
  methods: {
    editMarca: function editMarca(id_marca) {
      Global.$emit('editMarca', id_marca);
    },
    getMarcaList: function getMarcaList() {
      var _this2 = this;

      this.block_ui();
      axios.post('marcas/getMarcaList', {
        'status': this.status
      }).then(function (response) {
        _this2.marcaList = response.data;
      })["catch"](function (error) {
        _this2.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this2.unblock_ui();
      });
    },
    deleteMarca: function deleteMarca(id_marca) {
      var _this3 = this;

      if (confirm("¿Estás seguro?")) {
        this.block_ui();
        axios.post('marcas/deleteMarca', {
          id_marca: id_marca
        }).then(function (response) {
          Global.$emit('getMarcaList');

          _this3.show_message('success', 'La marca fue eliminada correctamente');
        })["catch"](function (error) {
          _this3.show_message('error', 'Oops, algo salió mal');
        }).then(function () {
          _this3.unblock_ui();
        });
      }
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/marcas/SaveMarca.vue?vue&type=script&lang=js&":
/*!****************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/marcas/SaveMarca.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      dialog: false,
      datepickerDialog: false,
      marca: {},
      saveUrl: '',

      /* Form Rules */
      required: function required(v) {
        return !!v || 'Este campo es obligatorio';
      },
      maxChars: function maxChars(v) {
        return !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres';
      },
      email: function email(v) {
        return !!v && /.+@.+/.test(v) || 'El e-mail debe ser válido';
      }
    };
  },
  mounted: function mounted() {
    var _this = this;

    Global.$on('editMarca', function (id_marca) {
      _this.editMarca(id_marca);
    });
  },
  watch: {
    datepickerDialog: function datepickerDialog(val) {
      var _this2 = this;

      // set datepicker to open in year
      val && setTimeout(function () {
        return _this2.$refs.datepicker.activePicker = 'YEAR';
      });
    }
  },
  methods: {
    newMarca: function newMarca() {
      this.$refs.marcaForm.resetValidation();
      this.marca = {
        status: true
      };
      this.dialog = true;
      this.saveUrl = 'marcas/insertMarca';
    },
    editMarca: function editMarca(id_marca) {
      var _this3 = this;

      this.$refs.marcaForm.resetValidation();
      this.saveUrl = 'marcas/updateMarca';
      this.$root.block_ui();
      axios.post('marcas/getMarca', {
        id_marca: id_marca
      }).then(function (response) {
        _this3.marca = response.data;
        _this3.dialog = true;
      })["catch"](function (error) {
        _this3.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this3.$root.unblock_ui();
      });
    },
    saveMarca: function saveMarca() {
      var _this4 = this;

      if (this.$refs.marcaForm.validate()) {
        this.$root.block_ui();
        axios.post(this.saveUrl, {
          'marca': this.marca
        }).then(function (response) {
          _this4.dialog = false;
          Global.$emit('getMarcaList');

          _this4.$root.show_message('success', 'La marca fue guardada correctamente');
        })["catch"](function (error) {
          _this4.$root.show_message('error', 'Oops! Algo salió mal');
        }).then(function () {
          _this4.$root.unblock_ui();
        });
      }
    }
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/marcas/MarcaList.vue?vue&type=template&id=30d48400&":
/*!********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/marcas/MarcaList.vue?vue&type=template&id=30d48400& ***!
  \********************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function() {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "div",
    [
      _c(
        "v-card",
        [
          _c(
            "v-card-title",
            { staticClass: "pa-0" },
            [
              _c(
                "v-layout",
                { attrs: { row: "", wrap: "" } },
                [
                  _c(
                    "v-flex",
                    { staticClass: "pa-2", attrs: { xs12: "", sm12: "" } },
                    [
                      _c("v-select", {
                        attrs: {
                          box: "",
                          "hide-details": "",
                          items: [
                            { value: 1, text: "Activas" },
                            { value: 0, text: "Inactivas" }
                          ],
                          "item-text": "text",
                          "item-value": "value",
                          label: "Estado"
                        },
                        on: {
                          change: function($event) {
                            return _vm.getMarcaList()
                          }
                        },
                        model: {
                          value: _vm.status,
                          callback: function($$v) {
                            _vm.status = $$v
                          },
                          expression: "status"
                        }
                      })
                    ],
                    1
                  )
                ],
                1
              )
            ],
            1
          ),
          _vm._v(" "),
          _c("v-data-table", {
            attrs: {
              headers: [
                { text: "Código", value: "codigo" },
                { text: "Marca", value: "marca" },
                { text: "Nombre del Responsable", value: "nombre_responsable" },
                { text: "Celular", value: "celular" },
                { text: "Email", value: "email" },
                {
                  text: "Acciones",
                  value: "acciones",
                  align: "center",
                  sortable: false
                }
              ],
              items: _vm.marcaList,
              "rows-per-page-items": [50, 80, 100]
            },
            scopedSlots: _vm._u([
              {
                key: "items",
                fn: function(props) {
                  return [
                    _c("td", [_vm._v(_vm._s(props.item.codigo))]),
                    _vm._v(" "),
                    _c("td", [_vm._v(_vm._s(props.item.marca))]),
                    _vm._v(" "),
                    _c("td", [_vm._v(_vm._s(props.item.nombre_responsable))]),
                    _vm._v(" "),
                    _c("td", [_vm._v(_vm._s(props.item.celular))]),
                    _vm._v(" "),
                    _c("td", [_vm._v(_vm._s(props.item.email))]),
                    _vm._v(" "),
                    _c("td", { staticClass: "justify-center layout" }, [
                      _c(
                        "button",
                        {
                          staticClass:
                            "mr-0 ml-0 v-btn v-btn--icon theme--light",
                          attrs: { type: "button" },
                          on: {
                            click: function($event) {
                              return _vm.editMarca(props.item.id_marca)
                            }
                          }
                        },
                        [
                          _c("div", { staticClass: "v-btn__content" }, [
                            _c(
                              "i",
                              {
                                staticClass:
                                  "v-icon material-icons theme--light",
                                staticStyle: { "font-size": "16px" },
                                attrs: { "aria-hidden": "true" }
                              },
                              [_vm._v("edit")]
                            )
                          ])
                        ]
                      ),
                      _vm._v(" "),
                      _c(
                        "button",
                        {
                          staticClass:
                            "mr-0 ml-0 v-btn v-btn--icon theme--light",
                          attrs: { type: "button" },
                          on: {
                            click: function($event) {
                              return _vm.deleteMarca(props.item.id_marca)
                            }
                          }
                        },
                        [
                          _c("div", { staticClass: "v-btn__content" }, [
                            _c(
                              "i",
                              {
                                staticClass:
                                  "v-icon material-icons theme--light",
                                staticStyle: { "font-size": "16px" },
                                attrs: { "aria-hidden": "true" }
                              },
                              [_vm._v("delete")]
                            )
                          ])
                        ]
                      )
                    ])
                  ]
                }
              }
            ])
          })
        ],
        1
      )
    ],
    1
  )
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/marcas/SaveMarca.vue?vue&type=template&id=6aac6145&":
/*!********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/marcas/SaveMarca.vue?vue&type=template&id=6aac6145& ***!
  \********************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function() {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "div",
    [
      _c(
        "v-btn",
        {
          attrs: { fab: "", bottom: "", right: "", dark: "", fixed: "" },
          on: {
            click: function($event) {
              $event.stopPropagation()
              return _vm.newMarca()
            }
          }
        },
        [_c("v-icon", [_vm._v("add")])],
        1
      ),
      _vm._v(" "),
      _c(
        "v-dialog",
        {
          attrs: { width: "800px" },
          model: {
            value: _vm.dialog,
            callback: function($$v) {
              _vm.dialog = $$v
            },
            expression: "dialog"
          }
        },
        [
          _c(
            "v-card",
            [
              _c("v-card-title", { staticClass: "grey lighten-4 py-4 title" }, [
                _vm._v("Marca")
              ]),
              _vm._v(" "),
              _c(
                "v-form",
                { ref: "marcaForm" },
                [
                  _c(
                    "v-container",
                    [
                      _c(
                        "v-layout",
                        { attrs: { row: "", wrap: "" } },
                        [
                          _c(
                            "v-flex",
                            { attrs: { xs12: "", sm6: "" } },
                            [
                              _c("v-text-field", {
                                ref: "marcaNombre",
                                attrs: {
                                  rules: [_vm.required, _vm.maxChars],
                                  label: "Marca"
                                },
                                model: {
                                  value: _vm.marca.marca,
                                  callback: function($$v) {
                                    _vm.$set(_vm.marca, "marca", $$v)
                                  },
                                  expression: "marca.marca"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-flex",
                            { attrs: { xs12: "", sm6: "" } },
                            [
                              _c("v-text-field", {
                                attrs: {
                                  rules: [_vm.required, _vm.maxChars],
                                  label: "Código"
                                },
                                model: {
                                  value: _vm.marca.codigo,
                                  callback: function($$v) {
                                    _vm.$set(_vm.marca, "codigo", $$v)
                                  },
                                  expression: "marca.codigo"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-flex",
                            { attrs: { xs12: "", sm6: "" } },
                            [
                              _c("v-text-field", {
                                attrs: {
                                  rules: [_vm.required, _vm.maxChars],
                                  label: "Nombre del Responsable"
                                },
                                model: {
                                  value: _vm.marca.nombre_responsable,
                                  callback: function($$v) {
                                    _vm.$set(
                                      _vm.marca,
                                      "nombre_responsable",
                                      $$v
                                    )
                                  },
                                  expression: "marca.nombre_responsable"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-flex",
                            { attrs: { xs12: "", sm6: "" } },
                            [
                              _c("v-switch", {
                                attrs: { label: "Estado" },
                                model: {
                                  value: _vm.marca.status,
                                  callback: function($$v) {
                                    _vm.$set(_vm.marca, "status", $$v)
                                  },
                                  expression: "marca.status"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-flex",
                            { attrs: { xs12: "", sm6: "" } },
                            [
                              _c(
                                "v-dialog",
                                {
                                  attrs: { "full-width": "", width: "290px" },
                                  scopedSlots: _vm._u([
                                    {
                                      key: "activator",
                                      fn: function(ref) {
                                        var on = ref.on
                                        return [
                                          _c(
                                            "v-text-field",
                                            _vm._g(
                                              {
                                                attrs: {
                                                  label: "Fecha de Nacimiento",
                                                  "prepend-icon": "event",
                                                  readonly: ""
                                                },
                                                model: {
                                                  value:
                                                    _vm.marca.fecha_nacimiento,
                                                  callback: function($$v) {
                                                    _vm.$set(
                                                      _vm.marca,
                                                      "fecha_nacimiento",
                                                      $$v
                                                    )
                                                  },
                                                  expression:
                                                    "marca.fecha_nacimiento"
                                                }
                                              },
                                              on
                                            )
                                          )
                                        ]
                                      }
                                    }
                                  ]),
                                  model: {
                                    value: _vm.datepickerDialog,
                                    callback: function($$v) {
                                      _vm.datepickerDialog = $$v
                                    },
                                    expression: "datepickerDialog"
                                  }
                                },
                                [
                                  _vm._v(" "),
                                  _c(
                                    "v-date-picker",
                                    {
                                      ref: "datepicker",
                                      attrs: {
                                        max: new Date()
                                          .toISOString()
                                          .substr(0, 10),
                                        min: "1950-01-01",
                                        scrollable: ""
                                      },
                                      on: {
                                        change: function($event) {
                                          _vm.datepickerDialog = false
                                        }
                                      },
                                      model: {
                                        value: _vm.marca.fecha_nacimiento,
                                        callback: function($$v) {
                                          _vm.$set(
                                            _vm.marca,
                                            "fecha_nacimiento",
                                            $$v
                                          )
                                        },
                                        expression: "marca.fecha_nacimiento"
                                      }
                                    },
                                    [
                                      _c("v-spacer"),
                                      _vm._v(" "),
                                      _c(
                                        "v-btn",
                                        {
                                          attrs: { flat: "", color: "primary" },
                                          on: {
                                            click: function($event) {
                                              _vm.datepickerDialog = false
                                            }
                                          }
                                        },
                                        [_vm._v("Cancelar")]
                                      ),
                                      _vm._v(" "),
                                      _c(
                                        "v-btn",
                                        {
                                          attrs: { flat: "", color: "primary" },
                                          on: {
                                            click: function($event) {
                                              _vm.datepickerDialog = false
                                            }
                                          }
                                        },
                                        [_vm._v("OK")]
                                      )
                                    ],
                                    1
                                  )
                                ],
                                1
                              )
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-flex",
                            { attrs: { xs12: "", sm6: "" } },
                            [
                              _c("v-text-field", {
                                attrs: {
                                  rules: [_vm.required, _vm.maxChars],
                                  label: "Lugar de Nacimiento"
                                },
                                model: {
                                  value: _vm.marca.lugar_nacimiento,
                                  callback: function($$v) {
                                    _vm.$set(_vm.marca, "lugar_nacimiento", $$v)
                                  },
                                  expression: "marca.lugar_nacimiento"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-flex",
                            { attrs: { xs12: "", sm6: "" } },
                            [
                              _c("v-text-field", {
                                attrs: {
                                  rules: [_vm.required, _vm.maxChars],
                                  label: "Celular",
                                  mask: "phone"
                                },
                                model: {
                                  value: _vm.marca.celular,
                                  callback: function($$v) {
                                    _vm.$set(_vm.marca, "celular", $$v)
                                  },
                                  expression: "marca.celular"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-flex",
                            { attrs: { xs12: "", sm6: "" } },
                            [
                              _c("v-text-field", {
                                attrs: {
                                  rules: [
                                    _vm.required,
                                    _vm.maxChars,
                                    _vm.email
                                  ],
                                  label: "Email"
                                },
                                model: {
                                  value: _vm.marca.email,
                                  callback: function($$v) {
                                    _vm.$set(_vm.marca, "email", $$v)
                                  },
                                  expression: "marca.email"
                                }
                              })
                            ],
                            1
                          )
                        ],
                        1
                      )
                    ],
                    1
                  )
                ],
                1
              ),
              _vm._v(" "),
              _c(
                "v-card-actions",
                [
                  _c("v-spacer"),
                  _vm._v(" "),
                  _c(
                    "v-btn",
                    {
                      attrs: { flat: "", color: "primary" },
                      on: {
                        click: function($event) {
                          _vm.dialog = false
                        }
                      }
                    },
                    [_vm._v("Cancelar")]
                  ),
                  _vm._v(" "),
                  _c(
                    "v-btn",
                    {
                      attrs: { flat: "" },
                      on: {
                        click: function($event) {
                          return _vm.saveMarca()
                        }
                      }
                    },
                    [_vm._v("Guardar")]
                  )
                ],
                1
              )
            ],
            1
          )
        ],
        1
      )
    ],
    1
  )
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js":
/*!********************************************************************!*\
  !*** ./node_modules/vue-loader/lib/runtime/componentNormalizer.js ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return normalizeComponent; });
/* globals __VUE_SSR_CONTEXT__ */

// IMPORTANT: Do NOT use ES2015 features in this file (except for modules).
// This module is a runtime utility for cleaner component module output and will
// be included in the final webpack user bundle.

function normalizeComponent (
  scriptExports,
  render,
  staticRenderFns,
  functionalTemplate,
  injectStyles,
  scopeId,
  moduleIdentifier, /* server only */
  shadowMode /* vue-cli only */
) {
  // Vue.extend constructor export interop
  var options = typeof scriptExports === 'function'
    ? scriptExports.options
    : scriptExports

  // render functions
  if (render) {
    options.render = render
    options.staticRenderFns = staticRenderFns
    options._compiled = true
  }

  // functional template
  if (functionalTemplate) {
    options.functional = true
  }

  // scopedId
  if (scopeId) {
    options._scopeId = 'data-v-' + scopeId
  }

  var hook
  if (moduleIdentifier) { // server build
    hook = function (context) {
      // 2.3 injection
      context =
        context || // cached call
        (this.$vnode && this.$vnode.ssrContext) || // stateful
        (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext) // functional
      // 2.2 with runInNewContext: true
      if (!context && typeof __VUE_SSR_CONTEXT__ !== 'undefined') {
        context = __VUE_SSR_CONTEXT__
      }
      // inject component styles
      if (injectStyles) {
        injectStyles.call(this, context)
      }
      // register component module identifier for async chunk inferrence
      if (context && context._registeredComponents) {
        context._registeredComponents.add(moduleIdentifier)
      }
    }
    // used by ssr in case component is cached and beforeCreate
    // never gets called
    options._ssrRegister = hook
  } else if (injectStyles) {
    hook = shadowMode
      ? function () { injectStyles.call(this, this.$root.$options.shadowRoot) }
      : injectStyles
  }

  if (hook) {
    if (options.functional) {
      // for template-only hot-reload because in that case the render fn doesn't
      // go through the normalizer
      options._injectStyles = hook
      // register for functioal component in vue file
      var originalRender = options.render
      options.render = function renderWithStyleInjection (h, context) {
        hook.call(context)
        return originalRender(h, context)
      }
    } else {
      // inject component registration as beforeCreate hook
      var existing = options.beforeCreate
      options.beforeCreate = existing
        ? [].concat(existing, hook)
        : [hook]
    }
  }

  return {
    exports: scriptExports,
    options: options
  }
}


/***/ }),

/***/ "./resources/js/marcas/MarcaList.vue":
/*!*******************************************!*\
  !*** ./resources/js/marcas/MarcaList.vue ***!
  \*******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _MarcaList_vue_vue_type_template_id_30d48400___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./MarcaList.vue?vue&type=template&id=30d48400& */ "./resources/js/marcas/MarcaList.vue?vue&type=template&id=30d48400&");
/* harmony import */ var _MarcaList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./MarcaList.vue?vue&type=script&lang=js& */ "./resources/js/marcas/MarcaList.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _MarcaList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _MarcaList_vue_vue_type_template_id_30d48400___WEBPACK_IMPORTED_MODULE_0__["render"],
  _MarcaList_vue_vue_type_template_id_30d48400___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/marcas/MarcaList.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/marcas/MarcaList.vue?vue&type=script&lang=js&":
/*!********************************************************************!*\
  !*** ./resources/js/marcas/MarcaList.vue?vue&type=script&lang=js& ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_MarcaList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./MarcaList.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/marcas/MarcaList.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_MarcaList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/marcas/MarcaList.vue?vue&type=template&id=30d48400&":
/*!**************************************************************************!*\
  !*** ./resources/js/marcas/MarcaList.vue?vue&type=template&id=30d48400& ***!
  \**************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_MarcaList_vue_vue_type_template_id_30d48400___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./MarcaList.vue?vue&type=template&id=30d48400& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/marcas/MarcaList.vue?vue&type=template&id=30d48400&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_MarcaList_vue_vue_type_template_id_30d48400___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_MarcaList_vue_vue_type_template_id_30d48400___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/marcas/SaveMarca.vue":
/*!*******************************************!*\
  !*** ./resources/js/marcas/SaveMarca.vue ***!
  \*******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _SaveMarca_vue_vue_type_template_id_6aac6145___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./SaveMarca.vue?vue&type=template&id=6aac6145& */ "./resources/js/marcas/SaveMarca.vue?vue&type=template&id=6aac6145&");
/* harmony import */ var _SaveMarca_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./SaveMarca.vue?vue&type=script&lang=js& */ "./resources/js/marcas/SaveMarca.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _SaveMarca_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _SaveMarca_vue_vue_type_template_id_6aac6145___WEBPACK_IMPORTED_MODULE_0__["render"],
  _SaveMarca_vue_vue_type_template_id_6aac6145___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/marcas/SaveMarca.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/marcas/SaveMarca.vue?vue&type=script&lang=js&":
/*!********************************************************************!*\
  !*** ./resources/js/marcas/SaveMarca.vue?vue&type=script&lang=js& ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_SaveMarca_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./SaveMarca.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/marcas/SaveMarca.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_SaveMarca_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/marcas/SaveMarca.vue?vue&type=template&id=6aac6145&":
/*!**************************************************************************!*\
  !*** ./resources/js/marcas/SaveMarca.vue?vue&type=template&id=6aac6145& ***!
  \**************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_SaveMarca_vue_vue_type_template_id_6aac6145___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./SaveMarca.vue?vue&type=template&id=6aac6145& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/marcas/SaveMarca.vue?vue&type=template&id=6aac6145&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_SaveMarca_vue_vue_type_template_id_6aac6145___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_SaveMarca_vue_vue_type_template_id_6aac6145___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/marcas/marcas.js":
/*!***************************************!*\
  !*** ./resources/js/marcas/marcas.js ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

Vue.component('marca-list', __webpack_require__(/*! ./MarcaList.vue */ "./resources/js/marcas/MarcaList.vue")["default"]);
Vue.component('save-marca', __webpack_require__(/*! ./SaveMarca.vue */ "./resources/js/marcas/SaveMarca.vue")["default"]);
new Vue({
  el: '#app',
  mounted: function mounted() {
    Global.$emit('getMarcaList');
  }
});

/***/ }),

/***/ 3:
/*!*********************************************!*\
  !*** multi ./resources/js/marcas/marcas.js ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Applications/MAMP/htdocs/DEV/freelancer/diamante/resources/js/marcas/marcas.js */"./resources/js/marcas/marcas.js");


/***/ })

/******/ });