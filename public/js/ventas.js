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
/******/ 	return __webpack_require__(__webpack_require__.s = 7);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/ventas/Index.vue?vue&type=script&lang=js&":
/*!************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/ventas/Index.vue?vue&type=script&lang=js& ***!
  \************************************************************************************************************************************************************/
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
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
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
      corte: '',
      cbarra: '',
      current_id_venta_cargo: 1,
      ventaCargoList: [],
      subtotal: 0,
      total_descuento: 0,
      total: 0,
      efectivo: '',
      tarjeta: '',
      tarjeta_referencia: '',

      /* Dialog */
      dialog: false,
      dialog_total: 0,
      dialog_entregado: 0,
      dialog_cambio: 0,

      /* Dialog Descuento */
      dialogDescuento: false,
      dialogDescuento_id_venta_cargo: '',
      dialogDescuento_descuentoList: []
    };
  },
  mounted: function mounted() {
    var _this = this;

    this.getCorte();
    setTimeout(function () {
      _this.$refs.cbarra.focus();
    }, 200);
  },
  watch: {
    ventaCargoList: {
      handler: function handler() {
        var _this2 = this;

        this.subtotal = 0;
        this.total_descuento = 0;
        this.total = 0;
        this.ventaCargoList.forEach(function (row) {
          _this2.subtotal += parseFloat(row.importe);
          _this2.total_descuento += parseFloat(row.descuento);
          _this2.total += parseFloat(row.importe) - parseFloat(row.descuento);
        });
      },
      deep: true
    }
  },
  methods: {
    /* ====================================================================== *
      CARGOS
    * ====================================================================== */
    getCorte: function getCorte() {
      var _this3 = this;

      this.$root.block_ui();
      axios.post('ventas/getCorte').then(function (response) {
        _this3.corte = response.data;
      })["catch"](function (error) {
        _this3.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this3.$root.unblock_ui();
      });
    },
    removeProducto: function removeProducto(id_venta_cargo) {
      this.ventaCargoList = this.ventaCargoList.filter(function (obj) {
        return obj.id_venta_cargo + "" != id_venta_cargo + "";
      });
    },
    addProducto: function addProducto() {
      var _this4 = this;

      this.$root.block_ui();
      axios.post('ventas/getProductoStock', {
        cbarra: this.cbarra,
        currentProductoStockList: this.getCurrentProductoStockList()
      }).then(function (response) {
        if (typeof response.data === 'string') {
          _this4.$root.show_message('error', response.data);

          _this4.cbarra = '';
        } else {
          var producto_stock = response.data.productoStock;
          var new_cargo = {
            'id_producto_stock': producto_stock.id_producto_stock,
            'id_log_cargo': response.data.id_log_cargo,
            'id_venta_cargo': _this4.current_id_venta_cargo * -1,
            'id_producto': producto_stock.id_producto,
            'cbarra': producto_stock.cbarra,
            'imagen_url': producto_stock.producto.imagen_url,
            'nombre': producto_stock.producto.nombre,
            'descripcion': producto_stock.producto.descripcion,
            'marca': producto_stock.producto.marca.marca,
            'cantidad': 1,
            'importe': producto_stock.producto.precio,
            'descuento': 0,
            'naturaleza': 'C',
            'marcaDescuentoList': response.data.marcaDescuentoList
          };

          _this4.ventaCargoList.push(new_cargo);

          _this4.current_id_venta_cargo++;
          _this4.cbarra = '';
        }
      })["catch"](function (error) {
        _this4.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this4.$root.unblock_ui();
      });
    },
    getCurrentProductoStockList: function getCurrentProductoStockList() {
      var output = [];
      this.ventaCargoList.forEach(function (row) {
        output.push(row.id_producto_stock);
      });
      return output;
    },

    /* ====================================================================== *
      ABONOS
    * ====================================================================== */
    setEfectivo: function setEfectivo(importe) {
      this.efectivo = importe;
    },
    totalEfectivo: function totalEfectivo() {
      this.efectivo = this.total - this.tarjeta > 0 ? this.total - this.tarjeta : '';
    },
    totalTarjeta: function totalTarjeta() {
      this.tarjeta = this.total - this.efectivo > 0 ? this.total - this.efectivo : '';
    },

    /* ====================================================================== *
           PAGAR
    * ====================================================================== */
    pagar: function pagar() {
      var _this5 = this;

      var ventaAbonoList = [];
      var cambio = this.efectivo - this.total > 0 ? this.efectivo - this.total : 0;
      var efectivo = this.efectivo - cambio;
      var tarjeta = parseFloat(this.tarjeta);

      if (this.ventaCargoList.length <= 0) {
        this.$root.show_message('error', 'Debes agregar cargos antes de hacer una venta');
        return;
      }

      if (efectivo + tarjeta > this.total) {
        this.$root.show_message('error', 'No puedes pagar mas del total (Efectivo - Cambio + Tarjeta es mas que el total a pagar)');
        return;
      }

      if (efectivo + tarjeta < this.total) {
        this.$root.show_message('error', 'Debes agregar al menos una forma de pago');
        return;
      }

      if (efectivo > 0 && tarjeta > 0) {
        this.$root.show_message('error', 'Solo puedes pagar con una forma de pago, no puedes mezclar tarjeta con efectivo');
        return;
      }

      if (efectivo != '' && efectivo > 0) {
        var new_abono = {
          'descripcion': 'Cambio: $' + cambio,
          'tipo': 'efectivo',
          'importe': efectivo,
          'naturaleza': 'A'
        };
        ventaAbonoList.push(new_abono);
      }

      if (tarjeta != '' && tarjeta > 0) {
        var new_abono = {
          'descripcion': this.tarjeta_referencia,
          'tipo': 'tarjeta',
          'importe': tarjeta,
          'naturaleza': 'A'
        };
        ventaAbonoList.push(new_abono);
      }

      this.$root.block_ui();
      axios.post('ventas/saveVenta', {
        'ventaCargoList': this.ventaCargoList,
        'ventaAbonoList': ventaAbonoList
      }).then(function (response) {
        if (response.data == '') {
          // no errors
          _this5.pagado();
        } else {
          // errors found :(
          _this5.$root.show_message('error', response.data);
        }
      })["catch"](function (error) {
        _this5.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this5.$root.unblock_ui();
      });
    },
    pagado: function pagado() {
      /* dialog vars */
      this.dialog_total = this.total;
      this.dialog_entregado = this.efectivo + this.tarjeta;
      this.dialog_cambio = this.efectivo - this.total > 0 ? this.efectivo - this.total : 0;
      /* reset vars */

      this.ventaCargoList = [];
      this.total = 0;
      this.efectivo = '';
      this.tarjeta = '';
      this.tarjeta_referencia = '';
      /* show dialog */

      this.dialog = true;
    },
    cerrarPagoExitoso: function cerrarPagoExitoso() {
      var _this6 = this;

      this.dialog = false;
      setTimeout(function () {
        _this6.$refs.cbarra.focus();
      }, 200);
    },

    /* ====================================================================== *
            DESCUENTO
     * ====================================================================== */
    getDescuentoList: function getDescuentoList(id_venta_cargo, marcaDescuentoList) {
      if (marcaDescuentoList.length > 0) {
        this.dialogDescuento = true;
        this.dialogDescuento_descuentoList = marcaDescuentoList;
        this.dialogDescuento_id_venta_cargo = id_venta_cargo;
      }
    },
    aplicarDescuento: function aplicarDescuento(descuento, tipo_descuento, descripcion) {
      var _this7 = this;

      var item = this.ventaCargoList.filter(function (obj) {
        return obj.id_venta_cargo + '' === _this7.dialogDescuento_id_venta_cargo + '';
      })[0];

      if (item !== undefined) {
        if (tipo_descuento == 'porcentaje') {
          item.descuento = Math.round(parseFloat(item.importe) * parseFloat(descuento) / 100);
        } else {
          item.descuento = descuento;
        }

        if (item.descuento < 0) {
          item.descuento = 0;
        }

        item.descripcion_descuento = descripcion;
      }

      this.$forceUpdate();
      this.dialogDescuento = false;
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/ventas/LogCargos.vue?vue&type=script&lang=js&":
/*!****************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/ventas/LogCargos.vue?vue&type=script&lang=js& ***!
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
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      dialog: false,
      logCargoList: []
    };
  },
  mounted: function mounted() {
    var _this = this;

    Global.$on('logCargos', function () {
      _this.getLogCargoList();
    });
  },
  methods: {
    getLogCargoList: function getLogCargoList() {
      var _this2 = this;

      this.$root.block_ui();
      axios.post('ventas/getLogCargoList').then(function (response) {
        _this2.logCargoList = response.data;
        _this2.dialog = true;
      })["catch"](function (error) {
        _this2.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this2.$root.unblock_ui();
      });
    }
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/ventas/Index.vue?vue&type=template&id=208e66c8&":
/*!****************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/ventas/Index.vue?vue&type=template&id=208e66c8& ***!
  \****************************************************************************************************************************************************************************************************/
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
      _c("h1", [_vm._v("Ventas")]),
      _vm._v(" "),
      _c("br"),
      _vm._v(" "),
      _vm.corte == "" || _vm.corte == null
        ? _c(
            "v-alert",
            {
              attrs: { value: true, color: "info", icon: "info", outlined: "" }
            },
            [_vm._v("\n        No tienes un corte abierto\n    ")]
          )
        : _vm._e(),
      _vm._v(" "),
      _c("log-cargos"),
      _vm._v(" "),
      _c(
        "v-container",
        {
          directives: [
            {
              name: "show",
              rawName: "v-show",
              value: _vm.corte != "" && _vm.corte != null,
              expression: "corte!='' && corte!=null"
            }
          ],
          attrs: { "grid-list-xl": "", "pa-0": "" }
        },
        [
          _c(
            "v-row",
            [
              _c(
                "v-col",
                { attrs: { cols: "12", sm: "12", md: "7" } },
                [
                  _c(
                    "v-card",
                    [
                      _c(
                        "v-container",
                        { attrs: { "pa-3": "" } },
                        [
                          _c("v-text-field", {
                            ref: "cbarra",
                            attrs: {
                              filled: "",
                              "hide-details": "",
                              label: "Código de Barra"
                            },
                            on: {
                              keyup: function($event) {
                                if (
                                  !$event.type.indexOf("key") &&
                                  _vm._k(
                                    $event.keyCode,
                                    "enter",
                                    13,
                                    $event.key,
                                    "Enter"
                                  )
                                ) {
                                  return null
                                }
                                return _vm.addProducto()
                              }
                            },
                            model: {
                              value: _vm.cbarra,
                              callback: function($$v) {
                                _vm.cbarra = $$v
                              },
                              expression: "cbarra"
                            }
                          })
                        ],
                        1
                      ),
                      _vm._v(" "),
                      _c(
                        "v-container",
                        {
                          staticClass: "grey lighten-4",
                          staticStyle: { "min-height": "300px" },
                          attrs: { "pa-3": "" }
                        },
                        [
                          _vm._l(_vm.ventaCargoList, function(row, index) {
                            return [
                              _c(
                                "v-list",
                                [
                                  _c(
                                    "v-list-item",
                                    [
                                      _c(
                                        "v-list-item-action",
                                        [
                                          _c(
                                            "v-btn",
                                            {
                                              staticClass: "mr-0 ml-0",
                                              attrs: { icon: "" },
                                              on: {
                                                click: function($event) {
                                                  return _vm.removeProducto(
                                                    row.id_venta_cargo
                                                  )
                                                }
                                              }
                                            },
                                            [
                                              _c(
                                                "v-icon",
                                                { attrs: { small: "" } },
                                                [_vm._v("cancel")]
                                              )
                                            ],
                                            1
                                          )
                                        ],
                                        1
                                      ),
                                      _vm._v(" "),
                                      _c(
                                        "v-list-item-content",
                                        [
                                          _c(
                                            "v-list-item-title",
                                            {
                                              class: [
                                                row.marcaDescuentoList.length >
                                                0
                                                  ? "blue--text"
                                                  : ""
                                              ],
                                              style: [
                                                row.marcaDescuentoList.length >
                                                0
                                                  ? { cursor: "pointer" }
                                                  : {}
                                              ],
                                              on: {
                                                click: function($event) {
                                                  return _vm.getDescuentoList(
                                                    row.id_venta_cargo,
                                                    row.marcaDescuentoList
                                                  )
                                                }
                                              }
                                            },
                                            [
                                              _vm._v(
                                                "\n\t\t\t\t\t\t\t\t\t\t\t" +
                                                  _vm._s(row.nombre) +
                                                  "\n\t\t\t\t\t\t\t\t\t\t"
                                              )
                                            ]
                                          ),
                                          _vm._v(" "),
                                          _c("v-list-item-subtitle", [
                                            _vm._v(
                                              "\n\t\t\t\t\t\t\t\t\t\t\t" +
                                                _vm._s(row.descripcion)
                                            ),
                                            _c(
                                              "span",
                                              { staticClass: "marca_producto" },
                                              [
                                                _vm._v(
                                                  " de " + _vm._s(row.marca)
                                                )
                                              ]
                                            )
                                          ])
                                        ],
                                        1
                                      ),
                                      _vm._v(" "),
                                      _c("v-list-item-action", [
                                        _c(
                                          "div",
                                          [
                                            _c(
                                              "v-tooltip",
                                              {
                                                attrs: { top: "" },
                                                scopedSlots: _vm._u(
                                                  [
                                                    {
                                                      key: "activator",
                                                      fn: function(ref) {
                                                        var on = ref.on
                                                        return [
                                                          _c(
                                                            "span",
                                                            _vm._g({}, on),
                                                            [
                                                              _vm._v(
                                                                "\n\t\t\t\t\t\t                                $" +
                                                                  _vm._s(
                                                                    _vm._f(
                                                                      "number_format"
                                                                    )(
                                                                      row.importe
                                                                    )
                                                                  ) +
                                                                  "\n\t\t\t\t\t\t                            "
                                                              )
                                                            ]
                                                          )
                                                        ]
                                                      }
                                                    }
                                                  ],
                                                  null,
                                                  true
                                                )
                                              },
                                              [
                                                _vm._v(" "),
                                                _c("span", [
                                                  _vm._v(
                                                    "$" +
                                                      _vm._s(
                                                        _vm._f("number_format")(
                                                          row.importe -
                                                            row.descuento
                                                        )
                                                      )
                                                  )
                                                ])
                                              ]
                                            )
                                          ],
                                          1
                                        ),
                                        _vm._v(" "),
                                        _c(
                                          "small",
                                          {
                                            directives: [
                                              {
                                                name: "show",
                                                rawName: "v-show",
                                                value: row.descuento > 0,
                                                expression: "row.descuento>0"
                                              }
                                            ],
                                            staticClass: "red--text"
                                          },
                                          [
                                            _vm._v(
                                              "-$" +
                                                _vm._s(
                                                  _vm._f("number_format")(
                                                    row.descuento
                                                  )
                                                )
                                            )
                                          ]
                                        )
                                      ])
                                    ],
                                    1
                                  )
                                ],
                                1
                              ),
                              _vm._v(" "),
                              index + 1 < _vm.ventaCargoList.length
                                ? _c("v-divider")
                                : _vm._e()
                            ]
                          })
                        ],
                        2
                      ),
                      _vm._v(" "),
                      _c(
                        "v-container",
                        { attrs: { "py-2": "", "px-0": "" } },
                        [
                          _c(
                            "v-list",
                            { staticClass: "pa-0 ma-0", attrs: { dense: "" } },
                            [
                              _c(
                                "v-list-item",
                                [
                                  _c(
                                    "v-list-item-content",
                                    { staticClass: "pa-0" },
                                    [
                                      _c("v-list-item-action-text", [
                                        _vm._v("Sub Total")
                                      ])
                                    ],
                                    1
                                  ),
                                  _vm._v(" "),
                                  _c(
                                    "v-list-item-action",
                                    { staticClass: "ma-0" },
                                    [
                                      _vm._v(
                                        "\n\t\t\t\t\t\t\t\t\t$" +
                                          _vm._s(_vm.subtotal) +
                                          "\n\t\t\t\t\t\t\t\t"
                                      )
                                    ]
                                  )
                                ],
                                1
                              ),
                              _vm._v(" "),
                              _c(
                                "v-list-item",
                                { attrs: { "pa-0": "" } },
                                [
                                  _c(
                                    "v-list-item-content",
                                    { staticClass: "pa-0" },
                                    [
                                      _c("v-list-item-action-text", [
                                        _vm._v("Descuento")
                                      ])
                                    ],
                                    1
                                  ),
                                  _vm._v(" "),
                                  _c(
                                    "v-list-item-action",
                                    { staticClass: "ma-0" },
                                    [
                                      _vm._v(
                                        "\n\t\t\t\t\t\t\t\t\t-$" +
                                          _vm._s(_vm.total_descuento) +
                                          "\n\t\t\t\t\t\t\t\t"
                                      )
                                    ]
                                  )
                                ],
                                1
                              ),
                              _vm._v(" "),
                              _c(
                                "v-list-item",
                                [
                                  _c(
                                    "v-list-item-content",
                                    { staticClass: "pa-0" },
                                    [
                                      _c(
                                        "v-list-item-action-text",
                                        { staticClass: "font-weight-bold" },
                                        [_vm._v("TOTAL")]
                                      )
                                    ],
                                    1
                                  ),
                                  _vm._v(" "),
                                  _c(
                                    "v-list-item-action",
                                    { staticClass: "font-weight-bold ma-0" },
                                    [
                                      _vm._v(
                                        "\n\t\t\t\t\t\t\t\t\t$" +
                                          _vm._s(_vm.total) +
                                          "\n\t\t\t\t\t\t\t\t"
                                      )
                                    ]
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
                ],
                1
              ),
              _vm._v(" "),
              _c(
                "v-col",
                { attrs: { cols: "12", sm: "12", md: "5" } },
                [
                  _c(
                    "v-card",
                    [
                      _c(
                        "v-toolbar",
                        { attrs: { dark: "" } },
                        [
                          _c("v-toolbar-title", [_vm._v("COBRAR")]),
                          _vm._v(" "),
                          _c("v-spacer"),
                          _vm._v(" "),
                          _c("v-toolbar-title", [
                            _vm._v("$" + _vm._s(_vm.total))
                          ])
                        ],
                        1
                      ),
                      _vm._v(" "),
                      _c(
                        "v-container",
                        [
                          _c(
                            "v-row",
                            { attrs: { dense: "" } },
                            [
                              _c(
                                "v-col",
                                { attrs: { cols: "12", sm: "12", md: "8" } },
                                [
                                  _c("v-text-field", {
                                    attrs: {
                                      "prepend-icon": "attach_money",
                                      "append-icon": "save_alt",
                                      filled: "",
                                      "hide-details": "",
                                      label: "Efectivo"
                                    },
                                    on: { "click:append": _vm.totalEfectivo },
                                    model: {
                                      value: _vm.efectivo,
                                      callback: function($$v) {
                                        _vm.efectivo = $$v
                                      },
                                      expression: "efectivo"
                                    }
                                  }),
                                  _vm._v(" "),
                                  _c(
                                    "div",
                                    { staticClass: "text-right mt-1" },
                                    [
                                      _c(
                                        "v-btn",
                                        {
                                          staticClass: "ma-0 pa-0",
                                          attrs: {
                                            small: "",
                                            fab: "",
                                            text: ""
                                          },
                                          on: {
                                            click: function($event) {
                                              return _vm.setEfectivo(20)
                                            }
                                          }
                                        },
                                        [_vm._v("20")]
                                      ),
                                      _vm._v(" "),
                                      _c(
                                        "v-btn",
                                        {
                                          staticClass: "ma-0 pa-0",
                                          attrs: {
                                            small: "",
                                            fab: "",
                                            text: ""
                                          },
                                          on: {
                                            click: function($event) {
                                              return _vm.setEfectivo(50)
                                            }
                                          }
                                        },
                                        [_vm._v("50")]
                                      ),
                                      _vm._v(" "),
                                      _c(
                                        "v-btn",
                                        {
                                          staticClass: "ma-0 pa-0",
                                          attrs: {
                                            small: "",
                                            fab: "",
                                            text: ""
                                          },
                                          on: {
                                            click: function($event) {
                                              return _vm.setEfectivo(100)
                                            }
                                          }
                                        },
                                        [_vm._v("100")]
                                      ),
                                      _vm._v(" "),
                                      _c(
                                        "v-btn",
                                        {
                                          staticClass: "ma-0 pa-0",
                                          attrs: {
                                            small: "",
                                            fab: "",
                                            text: ""
                                          },
                                          on: {
                                            click: function($event) {
                                              return _vm.setEfectivo(200)
                                            }
                                          }
                                        },
                                        [_vm._v("200")]
                                      ),
                                      _vm._v(" "),
                                      _c(
                                        "v-btn",
                                        {
                                          staticClass: "ma-0 pa-0",
                                          attrs: {
                                            small: "",
                                            fab: "",
                                            text: ""
                                          },
                                          on: {
                                            click: function($event) {
                                              return _vm.setEfectivo(500)
                                            }
                                          }
                                        },
                                        [_vm._v("500")]
                                      )
                                    ],
                                    1
                                  )
                                ],
                                1
                              ),
                              _vm._v(" "),
                              _c(
                                "v-col",
                                { attrs: { cols: "12", sm: "12", md: "4" } },
                                [
                                  _c("v-text-field", {
                                    attrs: {
                                      filled: "",
                                      "hide-details": "",
                                      value:
                                        _vm.efectivo - _vm.total > 0
                                          ? _vm.efectivo - _vm.total
                                          : 0,
                                      label: "Cambio",
                                      disabled: ""
                                    }
                                  })
                                ],
                                1
                              )
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-row",
                            { attrs: { dense: "" } },
                            [
                              _c(
                                "v-col",
                                { attrs: { cols: "12", sm: "12", md: "8" } },
                                [
                                  _c("v-text-field", {
                                    attrs: {
                                      "prepend-icon": "credit_card",
                                      "append-icon": "save_alt",
                                      filled: "",
                                      "hide-details": "",
                                      label: "Tarjeta"
                                    },
                                    on: { "click:append": _vm.totalTarjeta },
                                    model: {
                                      value: _vm.tarjeta,
                                      callback: function($$v) {
                                        _vm.tarjeta = $$v
                                      },
                                      expression: "tarjeta"
                                    }
                                  })
                                ],
                                1
                              ),
                              _vm._v(" "),
                              _c(
                                "v-col",
                                { attrs: { cols: "12", sm: "12", md: "4" } },
                                [
                                  _c("v-text-field", {
                                    attrs: {
                                      filled: "",
                                      "hide-details": "",
                                      label: "Referencia"
                                    },
                                    model: {
                                      value: _vm.tarjeta_referencia,
                                      callback: function($$v) {
                                        _vm.tarjeta_referencia = $$v
                                      },
                                      expression: "tarjeta_referencia"
                                    }
                                  })
                                ],
                                1
                              )
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c("br"),
                          _vm._v(" "),
                          _c(
                            "v-btn",
                            {
                              attrs: { block: "", dark: "" },
                              on: {
                                click: function($event) {
                                  return _vm.pagar()
                                }
                              }
                            },
                            [_vm._v("Pagar")]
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
        ],
        1
      ),
      _vm._v(" "),
      _c(
        "v-dialog",
        {
          attrs: { "max-width": "290" },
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
              _c(
                "v-container",
                { staticClass: "text-center pa-10" },
                [
                  _c(
                    "v-btn",
                    { attrs: { color: "purple", fab: "", dark: "" } },
                    [_c("v-icon", [_vm._v("done")])],
                    1
                  ),
                  _vm._v(" "),
                  _c("br"),
                  _c("br"),
                  _vm._v(" "),
                  _c("div", { staticClass: "headline" }, [
                    _vm._v("Pago Exitoso")
                  ])
                ],
                1
              ),
              _vm._v(" "),
              _c(
                "v-container",
                { attrs: { "py-2": "", "px-0": "" } },
                [
                  _c(
                    "v-list",
                    { staticClass: "pa-0 ma-0", attrs: { dense: "" } },
                    [
                      _c(
                        "v-list-item",
                        [
                          _c(
                            "v-list-item-content",
                            { staticClass: "pa-0" },
                            [
                              _c(
                                "v-list-item-action-text",
                                { staticClass: "font-weight-bold" },
                                [_vm._v("Monto Total")]
                              )
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-list-item-action",
                            { staticClass: "font-weight-bold ma-0" },
                            [
                              _vm._v(
                                "\n\t\t\t\t\t\t\t$" +
                                  _vm._s(_vm.dialog_total) +
                                  "\n\t\t\t\t\t\t"
                              )
                            ]
                          )
                        ],
                        1
                      ),
                      _vm._v(" "),
                      _c(
                        "v-list-item",
                        { attrs: { "pa-0": "" } },
                        [
                          _c(
                            "v-list-item-content",
                            { staticClass: "pa-0" },
                            [
                              _c("v-list-item-action-text", [
                                _vm._v("Monto Entregado")
                              ])
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c("v-list-item-action", { staticClass: "ma-0" }, [
                            _vm._v(
                              "\n\t\t\t\t\t\t\t$" +
                                _vm._s(_vm.dialog_entregado) +
                                "\n\t\t\t\t\t\t"
                            )
                          ])
                        ],
                        1
                      ),
                      _vm._v(" "),
                      _c(
                        "v-list-item",
                        [
                          _c(
                            "v-list-item-content",
                            { staticClass: "pa-0" },
                            [_c("v-list-item-action-text", [_vm._v("Cambio")])],
                            1
                          ),
                          _vm._v(" "),
                          _c("v-list-item-action", { staticClass: "ma-0" }, [
                            _vm._v(
                              "\n\t\t\t\t\t\t\t$" +
                                _vm._s(_vm.dialog_cambio) +
                                "\n\t\t\t\t\t\t"
                            )
                          ])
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
                      attrs: { text: "", color: "primary" },
                      on: {
                        click: function($event) {
                          return _vm.cerrarPagoExitoso()
                        }
                      }
                    },
                    [_vm._v("Cerrar")]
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
        "v-dialog",
        {
          attrs: { width: "600px" },
          model: {
            value: _vm.dialogDescuento,
            callback: function($$v) {
              _vm.dialogDescuento = $$v
            },
            expression: "dialogDescuento"
          }
        },
        [
          _c(
            "v-card",
            [
              _c("v-card-title", { staticClass: "grey lighten-4 py-4 title" }, [
                _vm._v("Descuentos Actuales")
              ]),
              _vm._v(" "),
              _c(
                "v-container",
                [
                  _c("v-simple-table", [
                    _c("thead", [
                      _c("tr", [
                        _c("th", { staticClass: "text-left" }, [
                          _vm._v("Descuento")
                        ]),
                        _vm._v(" "),
                        _c("th", { staticClass: "text-left" }, [
                          _vm._v("Descripción")
                        ]),
                        _vm._v(" "),
                        _c("th", { staticClass: "text-left" }, [
                          _vm._v("Acción")
                        ])
                      ])
                    ]),
                    _vm._v(" "),
                    _c(
                      "tbody",
                      _vm._l(_vm.dialogDescuento_descuentoList, function(item) {
                        return _c("tr", { key: item.name }, [
                          _c("td", [
                            _vm._v(
                              "\n\t                        \t-" +
                                _vm._s(item.descuento) +
                                _vm._s(
                                  item.tipo_descuento == "porcentaje" ? "%" : ""
                                ) +
                                "\n\t                        "
                            )
                          ]),
                          _vm._v(" "),
                          _c("td", [
                            _vm._v(
                              "\n\t                        \t" +
                                _vm._s(item.descripcion) +
                                "\n\t                        "
                            )
                          ]),
                          _vm._v(" "),
                          _c(
                            "td",
                            [
                              _c(
                                "v-btn",
                                {
                                  staticClass: "ma-0",
                                  attrs: { color: "info", small: "" },
                                  on: {
                                    click: function($event) {
                                      return _vm.aplicarDescuento(
                                        item.descuento,
                                        item.tipo_descuento,
                                        item.descripcion
                                      )
                                    }
                                  }
                                },
                                [_vm._v("Aplicar")]
                              )
                            ],
                            1
                          )
                        ])
                      }),
                      0
                    )
                  ])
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
                      attrs: { text: "", color: "primary" },
                      on: {
                        click: function($event) {
                          _vm.dialogDescuento = false
                        }
                      }
                    },
                    [_vm._v("Cerrar")]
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

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/ventas/LogCargos.vue?vue&type=template&id=14e0ef11&":
/*!********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/ventas/LogCargos.vue?vue&type=template&id=14e0ef11& ***!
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
              return _vm.getLogCargoList()
            }
          }
        },
        [_c("v-icon", [_vm._v("history")])],
        1
      ),
      _vm._v(" "),
      _c(
        "v-dialog",
        {
          attrs: { width: "900px" },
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
                _vm._v("Productos escaneados sin vender")
              ]),
              _vm._v(" "),
              _c(
                "v-container",
                [
                  _c("v-simple-table", [
                    _c("thead", [
                      _c("tr", [
                        _c("th", { staticClass: "text-left" }, [
                          _vm._v("Código de Barra")
                        ]),
                        _vm._v(" "),
                        _c("th", { staticClass: "text-left" }, [
                          _vm._v("Nombre")
                        ]),
                        _vm._v(" "),
                        _c("th", { staticClass: "text-left" }, [
                          _vm._v("Descripción")
                        ]),
                        _vm._v(" "),
                        _c("th", { staticClass: "text-left" }, [
                          _vm._v("Precio")
                        ]),
                        _vm._v(" "),
                        _c("th", { staticClass: "text-left" }, [
                          _vm._v("Fecha")
                        ])
                      ])
                    ]),
                    _vm._v(" "),
                    _c(
                      "tbody",
                      _vm._l(_vm.logCargoList, function(item) {
                        return _c("tr", { key: item.id_log_cargo }, [
                          _c("td", [_vm._v(_vm._s(item.cbarra))]),
                          _vm._v(" "),
                          _c("td", [_vm._v(_vm._s(item.nombre))]),
                          _vm._v(" "),
                          _c("td", [_vm._v(_vm._s(item.descripcion))]),
                          _vm._v(" "),
                          _c("td", { staticClass: "text-no-wrap" }, [
                            _vm._v(
                              "$" + _vm._s(_vm._f("number_format")(item.precio))
                            )
                          ]),
                          _vm._v(" "),
                          _c("td", [_vm._v(_vm._s(item.created_at))])
                        ])
                      }),
                      0
                    )
                  ])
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
                      attrs: { text: "", color: "primary" },
                      on: {
                        click: function($event) {
                          _vm.dialog = false
                        }
                      }
                    },
                    [_vm._v("Cerrar")]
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

/***/ "./resources/js/ventas/Index.vue":
/*!***************************************!*\
  !*** ./resources/js/ventas/Index.vue ***!
  \***************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Index_vue_vue_type_template_id_208e66c8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Index.vue?vue&type=template&id=208e66c8& */ "./resources/js/ventas/Index.vue?vue&type=template&id=208e66c8&");
/* harmony import */ var _Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Index.vue?vue&type=script&lang=js& */ "./resources/js/ventas/Index.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _Index_vue_vue_type_template_id_208e66c8___WEBPACK_IMPORTED_MODULE_0__["render"],
  _Index_vue_vue_type_template_id_208e66c8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/ventas/Index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/ventas/Index.vue?vue&type=script&lang=js&":
/*!****************************************************************!*\
  !*** ./resources/js/ventas/Index.vue?vue&type=script&lang=js& ***!
  \****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/ventas/Index.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/ventas/Index.vue?vue&type=template&id=208e66c8&":
/*!**********************************************************************!*\
  !*** ./resources/js/ventas/Index.vue?vue&type=template&id=208e66c8& ***!
  \**********************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_208e66c8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=template&id=208e66c8& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/ventas/Index.vue?vue&type=template&id=208e66c8&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_208e66c8___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_208e66c8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/ventas/LogCargos.vue":
/*!*******************************************!*\
  !*** ./resources/js/ventas/LogCargos.vue ***!
  \*******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _LogCargos_vue_vue_type_template_id_14e0ef11___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./LogCargos.vue?vue&type=template&id=14e0ef11& */ "./resources/js/ventas/LogCargos.vue?vue&type=template&id=14e0ef11&");
/* harmony import */ var _LogCargos_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./LogCargos.vue?vue&type=script&lang=js& */ "./resources/js/ventas/LogCargos.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _LogCargos_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _LogCargos_vue_vue_type_template_id_14e0ef11___WEBPACK_IMPORTED_MODULE_0__["render"],
  _LogCargos_vue_vue_type_template_id_14e0ef11___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/ventas/LogCargos.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/ventas/LogCargos.vue?vue&type=script&lang=js&":
/*!********************************************************************!*\
  !*** ./resources/js/ventas/LogCargos.vue?vue&type=script&lang=js& ***!
  \********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_LogCargos_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./LogCargos.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/ventas/LogCargos.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_LogCargos_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/ventas/LogCargos.vue?vue&type=template&id=14e0ef11&":
/*!**************************************************************************!*\
  !*** ./resources/js/ventas/LogCargos.vue?vue&type=template&id=14e0ef11& ***!
  \**************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_LogCargos_vue_vue_type_template_id_14e0ef11___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./LogCargos.vue?vue&type=template&id=14e0ef11& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/ventas/LogCargos.vue?vue&type=template&id=14e0ef11&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_LogCargos_vue_vue_type_template_id_14e0ef11___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_LogCargos_vue_vue_type_template_id_14e0ef11___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/ventas/ventas.js":
/*!***************************************!*\
  !*** ./resources/js/ventas/ventas.js ***!
  \***************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

Vue.component('index', __webpack_require__(/*! ./Index.vue */ "./resources/js/ventas/Index.vue")["default"]);
Vue.component('log-cargos', __webpack_require__(/*! ./LogCargos.vue */ "./resources/js/ventas/LogCargos.vue")["default"]);
new Vue({
  el: '#app',
  vuetify: new Vuetify({
    icons: {
      iconfont: 'mdiSvg'
    }
  })
});

/***/ }),

/***/ 7:
/*!*********************************************!*\
  !*** multi ./resources/js/ventas/ventas.js ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Applications/MAMP/htdocs/DEV/freelancer/diamante/resources/js/ventas/ventas.js */"./resources/js/ventas/ventas.js");


/***/ })

/******/ });