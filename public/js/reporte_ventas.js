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
/******/ 	return __webpack_require__(__webpack_require__.s = 9);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/Index.vue?vue&type=script&lang=js&":
/*!********************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/reporte_ventas/Index.vue?vue&type=script&lang=js& ***!
  \********************************************************************************************************************************************************************/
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
      pagination: {
        'sortBy': 'importe',
        'descending': true,
        'rowsPerPage': -1
      },
      from_date: '',
      from_date_dialog: false,
      till_date: '',
      till_date_dialog: false,
      all_marcas: true,
      single_marca: false,

      /* venta de todas las marcas */
      ventaCargoList: [],
      venta: [],
      total_venta: 0,

      /* Venta por marca */
      nombreMarca: '',
      ventamarca: [],
      total_ventamarca: 0,

      /* Detalles de la venta */
      dialog: false,
      ventamarca_detalle: [],
      total_ventamarca_detalle: 0
    };
  },
  mounted: function mounted() {
    var _this = this;

    this.getVentaCargoList();
    Global.$on('getVentaCargoList', function () {
      _this.getVentaCargoList();
    });
  },
  methods: {
    getVentaCargoList: function getVentaCargoList() {
      var _this2 = this;

      this.$root.block_ui();
      axios.post('reporte_ventas/getVentaCargoList').then(function (response) {
        _this2.ventaCargoList = response.data;

        _this2.generateVenta();
      })["catch"](function (error) {
        _this2.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this2.$root.unblock_ui();
      });
    },

    /* ====================================================================== *
         VENTA DE TODAS LAS MARCAS
    * ====================================================================== */
    generateVenta: function generateVenta() {
      var _this3 = this;

      this.venta = [];
      this.total_venta = 0;
      this.ventaCargoList.forEach(function (row) {
        var check = _this3.venta.filter(function (obj) {
          return obj.id_marca + "" === row.producto.marca.id_marca + "";
        })[0];

        var importe = row.naturaleza == 'A' ? parseFloat(row.importe * -1) : parseFloat(row.importe);

        if (check !== undefined) {
          check.importe = check.importe + importe;
          check.cantidad++;
        } else {
          _this3.venta.push({
            id_marca: row.producto.marca.id_marca,
            marca: row.producto.marca.marca,
            importe: importe,
            cantidad: 1
          });
        }

        _this3.total_venta += importe;
      });
    },

    /* ====================================================================== *
      VENTA DE UNA MARCA
    * ====================================================================== */
    goback: function goback() {
      this.ventamarca = [];
      this.single_marca = false;
      this.all_marcas = true;
    },
    generateVentaMarca: function generateVentaMarca(id_marca, marca) {
      var _this4 = this;

      this.nombreMarca = marca;
      this.ventamarca = [];
      this.total_ventamarca = 0;
      this.ventaCargoList.forEach(function (row) {
        if (row.producto.marca.id_marca == id_marca) {
          var check = _this4.ventamarca.filter(function (obj) {
            return obj.id_producto + "" === row.id_producto + "";
          })[0];

          var importe = row.naturaleza == 'A' ? parseFloat(row.importe * -1) : parseFloat(row.importe);

          if (check !== undefined) {
            check.importe = check.importe + importe;
            check.cantidad++;
          } else {
            _this4.ventamarca.push({
              id_marca: row.producto.marca.id_marca,
              id_producto: row.id_producto,
              producto: row.producto,
              importe: importe,
              cantidad: 1
            });
          }

          _this4.total_ventamarca += importe;
        }
      });
      this.single_marca = true;
      this.all_marcas = false;
    },

    /* ====================================================================== *
      DETALLE DE LA VENTA DE UNA MARCA
    * ====================================================================== */
    generateVentamarcaDetalle: function generateVentamarcaDetalle(id_marca, id_producto) {
      var _this5 = this;

      this.ventamarca_detalle = [];
      this.total_ventamarca_detalle = 0;
      this.ventaCargoList.forEach(function (row) {
        if (row.producto.marca.id_marca == id_marca && row.id_producto == id_producto) {
          var importe = row.naturaleza == 'A' ? parseFloat(row.importe * -1) : parseFloat(row.importe);

          _this5.ventamarca_detalle.push({
            id_producto: row.id_producto,
            producto: row.producto,
            importe: importe,
            cbarra: row.cbarra,
            fecha: row.venta.fecha
          });

          _this5.total_ventamarca_detalle += importe;
        }
      });
      this.dialog = true;
    }
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/Index.vue?vue&type=template&id=bbcaacd4&":
/*!************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/reporte_ventas/Index.vue?vue&type=template&id=bbcaacd4& ***!
  \************************************************************************************************************************************************************************************************************/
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
        "div",
        {
          directives: [
            {
              name: "show",
              rawName: "v-show",
              value: _vm.all_marcas,
              expression: "all_marcas"
            }
          ]
        },
        [
          _c("h1", [_vm._v("Reporte de Ventas")]),
          _vm._v(" "),
          _c("br"),
          _vm._v(" "),
          _c("v-data-table", {
            staticClass: "elevation-1",
            attrs: {
              headers: [
                { text: "Marca", value: "marca" },
                { text: "Cantidad", value: "cantidad", align: "right" },
                { text: "Importe", value: "importe", align: "right" }
              ],
              items: _vm.venta,
              pagination: _vm.pagination,
              "hide-actions": ""
            },
            on: {
              "update:pagination": function($event) {
                _vm.pagination = $event
              }
            },
            scopedSlots: _vm._u([
              {
                key: "items",
                fn: function(props) {
                  return [
                    _c("td", [
                      _c(
                        "a",
                        {
                          on: {
                            click: function($event) {
                              return _vm.generateVentaMarca(
                                props.item.id_marca,
                                props.item.marca
                              )
                            }
                          }
                        },
                        [_vm._v(_vm._s(props.item.marca))]
                      )
                    ]),
                    _vm._v(" "),
                    _c("td", { staticClass: "text-xs-right" }, [
                      _vm._v(_vm._s(props.item.cantidad))
                    ]),
                    _vm._v(" "),
                    _c("td", { staticClass: "text-xs-right" }, [
                      _vm._v("$" + _vm._s(props.item.importe))
                    ])
                  ]
                }
              },
              {
                key: "footer",
                fn: function() {
                  return [
                    _c("td", { attrs: { colspan: "2" } }, [
                      _c("strong", [_vm._v("TOTAL")])
                    ]),
                    _vm._v(" "),
                    _c("td", { staticClass: "text-xs-right" }, [
                      _vm._v("$" + _vm._s(_vm.total_venta))
                    ])
                  ]
                },
                proxy: true
              }
            ])
          })
        ],
        1
      ),
      _vm._v(" "),
      _c(
        "div",
        {
          directives: [
            {
              name: "show",
              rawName: "v-show",
              value: _vm.single_marca,
              expression: "single_marca"
            }
          ]
        },
        [
          _c("h1", [_vm._v(_vm._s(_vm.nombreMarca))]),
          _vm._v(" "),
          _c("br"),
          _vm._v(" "),
          _c(
            "v-btn",
            {
              staticClass: "ma-0 mb-2",
              attrs: { color: "info" },
              on: {
                click: function($event) {
                  return _vm.goback()
                }
              }
            },
            [_vm._v("Regresar")]
          ),
          _vm._v(" "),
          _c("v-data-table", {
            staticClass: "elevation-1",
            attrs: {
              headers: [
                { text: "Producto", value: "producto" },
                { text: "Cantidad", value: "cantidad", align: "right" },
                { text: "Importe", value: "importe", align: "right" }
              ],
              items: _vm.ventamarca,
              pagination: _vm.pagination,
              "hide-actions": ""
            },
            on: {
              "update:pagination": function($event) {
                _vm.pagination = $event
              }
            },
            scopedSlots: _vm._u([
              {
                key: "items",
                fn: function(props) {
                  return [
                    _c("td", [
                      _c(
                        "a",
                        {
                          on: {
                            click: function($event) {
                              return _vm.generateVentamarcaDetalle(
                                props.item.id_marca,
                                props.item.id_producto
                              )
                            }
                          }
                        },
                        [
                          _vm._v(
                            "\n\t                \t" +
                              _vm._s(props.item.producto.nombre) +
                              "\n\t                "
                          )
                        ]
                      )
                    ]),
                    _vm._v(" "),
                    _c("td", { staticClass: "text-xs-right" }, [
                      _vm._v(_vm._s(props.item.cantidad))
                    ]),
                    _vm._v(" "),
                    _c("td", { staticClass: "text-xs-right" }, [
                      _vm._v("$" + _vm._s(props.item.importe))
                    ])
                  ]
                }
              },
              {
                key: "footer",
                fn: function() {
                  return [
                    _c("td", { attrs: { colspan: "2" } }, [
                      _c("strong", [_vm._v("TOTAL")])
                    ]),
                    _vm._v(" "),
                    _c("td", { staticClass: "text-xs-right" }, [
                      _vm._v("$" + _vm._s(_vm.total_ventamarca))
                    ])
                  ]
                },
                proxy: true
              }
            ])
          })
        ],
        1
      ),
      _vm._v(" "),
      _c(
        "v-dialog",
        {
          attrs: { width: "840px" },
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
                _vm._v("Detalles")
              ]),
              _vm._v(" "),
              _c(
                "v-container",
                [
                  _c("v-data-table", {
                    attrs: {
                      headers: [
                        { text: "Producto", value: "producto" },
                        { text: "Código de Barra", value: "cbarra" },
                        { text: "Fecha", value: "fecha" },
                        { text: "Importe", value: "importe", align: "right" }
                      ],
                      items: _vm.ventamarca_detalle,
                      pagination: _vm.pagination,
                      "hide-actions": "",
                      flat: ""
                    },
                    on: {
                      "update:pagination": function($event) {
                        _vm.pagination = $event
                      }
                    },
                    scopedSlots: _vm._u([
                      {
                        key: "items",
                        fn: function(props) {
                          return [
                            _c("td", [
                              _vm._v(
                                "\n                        \t" +
                                  _vm._s(props.item.producto.nombre) +
                                  "\n                        \t"
                              ),
                              _c("br"),
                              _vm._v(" "),
                              _c("small", [
                                _vm._v(_vm._s(props.item.producto.descripcion))
                              ])
                            ]),
                            _vm._v(" "),
                            _c("td", [_vm._v(_vm._s(props.item.cbarra))]),
                            _vm._v(" "),
                            _c("td", [_vm._v(_vm._s(props.item.fecha))]),
                            _vm._v(" "),
                            _c("td", { staticClass: "text-xs-right" }, [
                              _vm._v("$" + _vm._s(props.item.importe))
                            ])
                          ]
                        }
                      },
                      {
                        key: "footer",
                        fn: function() {
                          return [
                            _c("td", { attrs: { colspan: "3" } }, [
                              _c("strong", [_vm._v("TOTAL")])
                            ]),
                            _vm._v(" "),
                            _c("td", { staticClass: "text-xs-right" }, [
                              _vm._v("$" + _vm._s(_vm.total_ventamarca_detalle))
                            ])
                          ]
                        },
                        proxy: true
                      }
                    ])
                  })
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
                          return _vm.insertCorte()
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

/***/ "./resources/js/reporte_ventas/Index.vue":
/*!***********************************************!*\
  !*** ./resources/js/reporte_ventas/Index.vue ***!
  \***********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Index_vue_vue_type_template_id_bbcaacd4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Index.vue?vue&type=template&id=bbcaacd4& */ "./resources/js/reporte_ventas/Index.vue?vue&type=template&id=bbcaacd4&");
/* harmony import */ var _Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Index.vue?vue&type=script&lang=js& */ "./resources/js/reporte_ventas/Index.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _Index_vue_vue_type_template_id_bbcaacd4___WEBPACK_IMPORTED_MODULE_0__["render"],
  _Index_vue_vue_type_template_id_bbcaacd4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/reporte_ventas/Index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/reporte_ventas/Index.vue?vue&type=script&lang=js&":
/*!************************************************************************!*\
  !*** ./resources/js/reporte_ventas/Index.vue?vue&type=script&lang=js& ***!
  \************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/Index.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/reporte_ventas/Index.vue?vue&type=template&id=bbcaacd4&":
/*!******************************************************************************!*\
  !*** ./resources/js/reporte_ventas/Index.vue?vue&type=template&id=bbcaacd4& ***!
  \******************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_bbcaacd4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=template&id=bbcaacd4& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/Index.vue?vue&type=template&id=bbcaacd4&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_bbcaacd4___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_bbcaacd4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/reporte_ventas/reporte_ventas.js":
/*!*******************************************************!*\
  !*** ./resources/js/reporte_ventas/reporte_ventas.js ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

Vue.component('index', __webpack_require__(/*! ./Index.vue */ "./resources/js/reporte_ventas/Index.vue")["default"]);
new Vue({
  el: '#app'
});

/***/ }),

/***/ 9:
/*!*************************************************************!*\
  !*** multi ./resources/js/reporte_ventas/reporte_ventas.js ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Applications/MAMP/htdocs/DEV/freelancer/diamante/resources/js/reporte_ventas/reporte_ventas.js */"./resources/js/reporte_ventas/reporte_ventas.js");


/***/ })

/******/ });