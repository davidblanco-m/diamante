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
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      pagination: {
        'sortBy': 'efectivo_tarjeta',
        'descending': true,
        'rowsPerPage': -1
      },

      /* from & till date */
      from_date: moment().startOf('month').format("YYYY-MM-DD"),
      from_date_dialog: false,
      till_date: moment().endOf('month').format("YYYY-MM-DD"),
      till_date_dialog: false,
      step: 'all_marcas',

      /* venta de todas las marcas */
      venta: [],
      total_tarjeta: 0,
      total_efectivo: 0,
      total: 0
    };
  },
  mounted: function mounted() {
    var _this = this;

    this.getVentaPorMarca();
    Global.$on('getVentaPorMarca', function () {
      _this.getVentaPorMarca();
    });
  },
  methods: {
    formattedDate: function formattedDate(date) {
      return date ? moment(date, 'YYYY-MM-DD').format('DD MMMM, YYYY') : '';
    },
    getVentaPorMarca: function getVentaPorMarca() {
      var _this2 = this;

      this.step = 'all_marcas';
      this.$root.block_ui();
      axios.post('reporte_ventas/getVentaPorMarca', {
        'from_date': this.from_date,
        'till_date': this.till_date
      }).then(function (response) {
        var output = response.data;
        _this2.venta = [];
        output.forEach(function (row) {
          var found = _this2.venta.filter(function (obj) {
            return obj.id_marca + "" == row.id_marca + "";
          })[0];

          var tarjeta = row.tarjeta ? parseFloat(row.importe) : 0;
          var efectivo = !row.tarjeta ? parseFloat(row.importe) : 0;

          if (found == undefined) {
            var new_obj = {
              'id_marca': row.id_marca,
              'marca': row.marca,
              'cantidad': row.cantidad,
              'tarjeta': tarjeta,
              'tarjeta95': tarjeta * 0.95,
              'efectivo': efectivo,
              'efectivo_tarjeta': tarjeta * 0.95 + efectivo
            };

            _this2.venta.push(new_obj);
          } else {
            found.cantidad += row.cantidad;
            found.tarjeta += tarjeta;
            found.tarjeta95 += tarjeta * 0.95;
            found.efectivo += efectivo;
            found.efectivo_tarjeta += tarjeta * 0.95 + efectivo;
          }
        });
        _this2.total_efectivo = 0;
        _this2.total_tarjeta = 0;
        _this2.total = 0;

        _this2.venta.forEach(function (row) {
          _this2.total_efectivo += parseFloat(row.efectivo);
          _this2.total_tarjeta += parseFloat(row.tarjeta95);
          _this2.total += parseFloat(row.efectivo_tarjeta);
        });
      })["catch"](function (error) {
        _this2.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this2.$root.unblock_ui();
      });
    },
    getVentaMarca: function getVentaMarca(id_marca, marca) {
      this.step = 'single_marca';
      Global.$emit('getVentaMarca', this.from_date, this.till_date, id_marca, marca);
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/VentaMarca.vue?vue&type=script&lang=js&":
/*!*************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/reporte_ventas/VentaMarca.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************************************************************************************************/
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
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      pagination: {
        'sortBy': 'importe',
        'descending': true,
        'rowsPerPage': -1
      },
      from_date: '',
      till_date: '',
      id_marca: '',
      marca: '',
      venta: [],
      total_tarjeta: 0,
      total_efectivo: 0,
      total: 0
    };
  },
  mounted: function mounted() {
    var _this = this;

    Global.$on('getVentaMarca', function (from_date, till_date, id_marca, marca) {
      _this.getVentaMarca(from_date, till_date, id_marca, marca);
    });
  },
  methods: {
    getVentaMarca: function getVentaMarca(from_date, till_date, id_marca, marca) {
      var _this2 = this;

      this.from_date = from_date;
      this.till_date = till_date;
      this.id_marca = id_marca;
      this.marca = marca;
      this.$root.block_ui();
      axios.post('reporte_ventas/getVentaMarca', {
        'from_date': this.from_date,
        'till_date': this.till_date,
        'id_marca': this.id_marca
      }).then(function (response) {
        var output = response.data;
        _this2.venta = [];
        output.forEach(function (row) {
          var found = _this2.venta.filter(function (obj) {
            return obj.id_producto + "" == row.id_producto + "";
          })[0];

          var tarjeta = row.tarjeta ? parseFloat(row.importe) : 0;
          var efectivo = !row.tarjeta ? parseFloat(row.importe) : 0;

          if (found == undefined) {
            var new_obj = {
              'id_producto': row.id_producto,
              'nombre': row.nombre,
              'cantidad': row.cantidad,
              'tarjeta': tarjeta,
              'tarjeta95': tarjeta * 0.95,
              'efectivo': efectivo,
              'efectivo_tarjeta': tarjeta * 0.95 + efectivo
            };

            _this2.venta.push(new_obj);
          } else {
            found.cantidad += row.cantidad;
            found.tarjeta += tarjeta;
            found.tarjeta95 += tarjeta * 0.95;
            found.efectivo += efectivo;
            found.efectivo_tarjeta += tarjeta * 0.95 + efectivo;
          }
        });
        _this2.total_efectivo = 0;
        _this2.total_tarjeta = 0;
        _this2.total = 0;

        _this2.venta.forEach(function (row) {
          _this2.total_efectivo += parseFloat(row.efectivo);
          _this2.total_tarjeta += parseFloat(row.tarjeta95);
          _this2.total += parseFloat(row.efectivo_tarjeta);
        });
      })["catch"](function (error) {
        _this2.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this2.$root.unblock_ui();
      });
    },
    getVentaMarcaDetalle: function getVentaMarcaDetalle(id_producto) {
      Global.$emit('getVentaMarcaDetalle', this.from_date, this.till_date, this.id_marca, id_producto);
    },
    goback: function goback() {
      Global.$emit('getVentaPorMarca');
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=script&lang=js&":
/*!********************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=script&lang=js& ***!
  \********************************************************************************************************************************************************************************/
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
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      pagination: {
        'sortBy': 'importe',
        'descending': true,
        'rowsPerPage': -1
      },
      dialog: false,
      venta: [],
      total_tarjeta: 0,
      total_efectivo: 0,
      total: 0
    };
  },
  mounted: function mounted() {
    var _this = this;

    Global.$on('getVentaMarcaDetalle', function (from_date, till_date, id_marca, id_producto) {
      _this.getVentaMarcaDetalle(from_date, till_date, id_marca, id_producto);
    });
  },
  methods: {
    getVentaMarcaDetalle: function getVentaMarcaDetalle(from_date, till_date, id_marca, id_producto) {
      var _this2 = this;

      this.$root.block_ui();
      axios.post('reporte_ventas/getVentaMarcaDetalle', {
        'from_date': from_date,
        'till_date': till_date,
        'id_marca': id_marca,
        'id_producto': id_producto
      }).then(function (response) {
        var output = response.data;
        _this2.venta = [];
        output.forEach(function (row) {
          var tarjeta = row.tarjeta ? parseFloat(row.importe - row.descuento) : 0;
          var efectivo = !row.tarjeta ? parseFloat(row.importe - row.descuento) : 0;
          var new_obj = {
            'id_producto': row.id_producto,
            'nombre': row.nombre,
            'cantidad': row.cantidad,
            'fecha': row.fecha,
            'cbarra': row.cbarra,
            'precio': row.importe,
            'descuento': row.descuento,
            'tarjeta': tarjeta,
            'tarjeta95': tarjeta * 0.95,
            'efectivo': efectivo,
            'efectivo_tarjeta': tarjeta * 0.95 + efectivo
          };

          _this2.venta.push(new_obj);
        });
        _this2.total_efectivo = 0;
        _this2.total_tarjeta = 0;
        _this2.total = 0;

        _this2.venta.forEach(function (row) {
          _this2.total_efectivo += parseFloat(row.efectivo);
          _this2.total_tarjeta += parseFloat(row.tarjeta95);
          _this2.total += parseFloat(row.efectivo_tarjeta);
        });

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
  return _c("div", [
    _c(
      "div",
      {
        directives: [
          {
            name: "show",
            rawName: "v-show",
            value: _vm.step == "all_marcas",
            expression: "step == 'all_marcas'"
          }
        ]
      },
      [
        _c("h1", [_vm._v("Reporte de Ventas")]),
        _vm._v(" "),
        _c("br"),
        _vm._v(" "),
        _c(
          "v-container",
          { attrs: { fluid: "", "grid-list-xl": "", "px-0": "" } },
          [
            _c(
              "v-layout",
              { attrs: { row: "", wrap: "", "align-end": "" } },
              [
                _c(
                  "v-flex",
                  { attrs: { xs12: "", sm6: "", md4: "" } },
                  [
                    _c(
                      "v-dialog",
                      {
                        attrs: { lazy: "", "full-width": "", width: "290px" },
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
                                        value: _vm.formattedDate(_vm.from_date),
                                        label: "Fecha Inicial",
                                        "prepend-icon": "event",
                                        readonly: "",
                                        "hide-details": ""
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
                          value: _vm.from_date_dialog,
                          callback: function($$v) {
                            _vm.from_date_dialog = $$v
                          },
                          expression: "from_date_dialog"
                        }
                      },
                      [
                        _vm._v(" "),
                        _c("v-date-picker", {
                          attrs: { "show-current": false, locale: "es-mx" },
                          on: {
                            input: function($event) {
                              _vm.from_date_dialog = false
                            }
                          },
                          model: {
                            value: _vm.from_date,
                            callback: function($$v) {
                              _vm.from_date = $$v
                            },
                            expression: "from_date"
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
                  "v-flex",
                  { attrs: { xs12: "", sm6: "", md4: "" } },
                  [
                    _c(
                      "v-dialog",
                      {
                        attrs: { lazy: "", "full-width": "", width: "290px" },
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
                                        value: _vm.formattedDate(_vm.till_date),
                                        label: "Fecha Final",
                                        "prepend-icon": "event",
                                        readonly: "",
                                        "hide-details": ""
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
                          value: _vm.till_date_dialog,
                          callback: function($$v) {
                            _vm.till_date_dialog = $$v
                          },
                          expression: "till_date_dialog"
                        }
                      },
                      [
                        _vm._v(" "),
                        _c("v-date-picker", {
                          attrs: { "show-current": false, locale: "es-mx" },
                          on: {
                            input: function($event) {
                              _vm.till_date_dialog = false
                            }
                          },
                          model: {
                            value: _vm.till_date,
                            callback: function($$v) {
                              _vm.till_date = $$v
                            },
                            expression: "till_date"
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
                  "v-flex",
                  { attrs: { xs12: "", sm6: "", md4: "" } },
                  [
                    _c(
                      "v-btn",
                      {
                        staticClass: "ma-0",
                        attrs: { color: "info" },
                        on: {
                          click: function($event) {
                            return _vm.getVentaPorMarca()
                          }
                        }
                      },
                      [_vm._v("Actualizar")]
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
        _c("v-data-table", {
          staticClass: "elevation-1",
          attrs: {
            headers: [
              { text: "Marca", value: "marca" },
              { text: "Cantidad", value: "cantidad", align: "right" },
              { text: "Efectivo", value: "efectivo", align: "right" },
              { text: "Tarjeta", value: "tarjeta", align: "right" },
              { text: "Total", value: "efectivo_tarjeta", align: "right" }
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
                            return _vm.getVentaMarca(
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
                    _vm._v(
                      "$" + _vm._s(_vm._f("number_format")(props.item.efectivo))
                    )
                  ]),
                  _vm._v(" "),
                  _c(
                    "td",
                    { staticClass: "text-xs-right" },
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
                                    _c("span", _vm._g({}, on), [
                                      _vm._v(
                                        "\n                                $" +
                                          _vm._s(
                                            _vm._f("number_format")(
                                              props.item.tarjeta95
                                            )
                                          ) +
                                          "\n                            "
                                      )
                                    ])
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
                                  _vm._f("number_format")(props.item.tarjeta)
                                )
                            )
                          ])
                        ]
                      )
                    ],
                    1
                  ),
                  _vm._v(" "),
                  _c("td", { staticClass: "text-xs-right" }, [
                    _vm._v(
                      "$" +
                        _vm._s(
                          _vm._f("number_format")(props.item.efectivo_tarjeta)
                        )
                    )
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
                    _vm._v(
                      "$" + _vm._s(_vm._f("number_format")(_vm.total_efectivo))
                    )
                  ]),
                  _vm._v(" "),
                  _c("td", { staticClass: "text-xs-right" }, [
                    _vm._v(
                      "$" + _vm._s(_vm._f("number_format")(_vm.total_tarjeta))
                    )
                  ]),
                  _vm._v(" "),
                  _c("td", { staticClass: "text-xs-right" }, [
                    _vm._v("$" + _vm._s(_vm._f("number_format")(_vm.total)))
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
            value: _vm.step == "single_marca",
            expression: "step == 'single_marca'"
          }
        ]
      },
      [_c("venta-marca")],
      1
    )
  ])
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/VentaMarca.vue?vue&type=template&id=06b4b388&":
/*!*****************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/reporte_ventas/VentaMarca.vue?vue&type=template&id=06b4b388& ***!
  \*****************************************************************************************************************************************************************************************************************/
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
      _c("h1", [_vm._v(_vm._s(_vm.marca))]),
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
            { text: "Efectivo", value: "efectivo", align: "right" },
            { text: "Tarjeta", value: "tarjeta", align: "right" },
            { text: "Total", value: "efectivo_tarjeta", align: "right" }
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
                          return _vm.getVentaMarcaDetalle(
                            props.item.id_producto
                          )
                        }
                      }
                    },
                    [
                      _vm._v(
                        "\n                \t" +
                          _vm._s(props.item.nombre) +
                          "\n                "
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
                  _vm._v(
                    "$" + _vm._s(_vm._f("number_format")(props.item.efectivo))
                  )
                ]),
                _vm._v(" "),
                _c(
                  "td",
                  { staticClass: "text-xs-right" },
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
                                  _c("span", _vm._g({}, on), [
                                    _vm._v(
                                      "\n                            $" +
                                        _vm._s(
                                          _vm._f("number_format")(
                                            props.item.tarjeta95
                                          )
                                        ) +
                                        "\n                        "
                                    )
                                  ])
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
                                _vm._f("number_format")(props.item.tarjeta)
                              )
                          )
                        ])
                      ]
                    )
                  ],
                  1
                ),
                _vm._v(" "),
                _c("td", { staticClass: "text-xs-right" }, [
                  _vm._v(
                    "$" +
                      _vm._s(
                        _vm._f("number_format")(props.item.efectivo_tarjeta)
                      )
                  )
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
                  _vm._v(
                    "$" + _vm._s(_vm._f("number_format")(_vm.total_efectivo))
                  )
                ]),
                _vm._v(" "),
                _c("td", { staticClass: "text-xs-right" }, [
                  _vm._v(
                    "$" + _vm._s(_vm._f("number_format")(_vm.total_tarjeta))
                  )
                ]),
                _vm._v(" "),
                _c("td", { staticClass: "text-xs-right" }, [
                  _vm._v("$" + _vm._s(_vm._f("number_format")(_vm.total)))
                ])
              ]
            },
            proxy: true
          }
        ])
      }),
      _vm._v(" "),
      _c("venta-marca-detalle")
    ],
    1
  )
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=template&id=39aa304b&":
/*!************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=template&id=39aa304b& ***!
  \************************************************************************************************************************************************************************************************************************/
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
        "v-dialog",
        {
          attrs: { width: "940px" },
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
                        { text: "Precio", value: "precio", align: "right" },
                        { text: "Efectivo", value: "efectivo", align: "right" },
                        { text: "Tarjeta", value: "tarjeta", align: "right" },
                        {
                          text: "Total",
                          value: "efectivo_tarjeta",
                          align: "right"
                        }
                      ],
                      items: _vm.venta,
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
                                  _vm._s(props.item.nombre) +
                                  "\n                        \t"
                              ),
                              _c("br"),
                              _vm._v(" "),
                              _c("small", [
                                _vm._v(_vm._s(props.item.descripcion))
                              ])
                            ]),
                            _vm._v(" "),
                            _c("td", [_vm._v(_vm._s(props.item.cbarra))]),
                            _vm._v(" "),
                            _c("td", [_vm._v(_vm._s(props.item.fecha))]),
                            _vm._v(" "),
                            _c("td", { staticClass: "text-xs-right" }, [
                              _c("div", [
                                _vm._v(
                                  "\n                                $" +
                                    _vm._s(
                                      _vm._f("number_format")(props.item.precio)
                                    ) +
                                    " \n                            "
                                )
                              ]),
                              _vm._v(" "),
                              _c(
                                "small",
                                {
                                  directives: [
                                    {
                                      name: "show",
                                      rawName: "v-show",
                                      value: props.item.descuento > 0,
                                      expression: "props.item.descuento>0"
                                    }
                                  ],
                                  staticClass: "red--text"
                                },
                                [
                                  _vm._v(
                                    "-$" +
                                      _vm._s(
                                        _vm._f("number_format")(
                                          props.item.descuento
                                        )
                                      )
                                  )
                                ]
                              )
                            ]),
                            _vm._v(" "),
                            _c("td", { staticClass: "text-xs-right" }, [
                              _vm._v(
                                "$" +
                                  _vm._s(
                                    _vm._f("number_format")(props.item.efectivo)
                                  )
                              )
                            ]),
                            _vm._v(" "),
                            _c(
                              "td",
                              { staticClass: "text-xs-right" },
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
                                              _c("span", _vm._g({}, on), [
                                                _vm._v(
                                                  "\n                                        $" +
                                                    _vm._s(
                                                      _vm._f("number_format")(
                                                        props.item.tarjeta95
                                                      )
                                                    ) +
                                                    "\n                                    "
                                                )
                                              ])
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
                                              props.item.tarjeta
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
                            _c("td", { staticClass: "text-xs-right" }, [
                              _vm._v(
                                "$" +
                                  _vm._s(
                                    _vm._f("number_format")(
                                      props.item.efectivo_tarjeta
                                    )
                                  )
                              )
                            ])
                          ]
                        }
                      },
                      {
                        key: "footer",
                        fn: function() {
                          return [
                            _c("td", { attrs: { colspan: "4" } }, [
                              _c("strong", [_vm._v("TOTAL")])
                            ]),
                            _vm._v(" "),
                            _c("td", { staticClass: "text-xs-right" }, [
                              _vm._v(
                                "$" +
                                  _vm._s(
                                    _vm._f("number_format")(_vm.total_efectivo)
                                  )
                              )
                            ]),
                            _vm._v(" "),
                            _c("td", { staticClass: "text-xs-right" }, [
                              _vm._v(
                                "$" +
                                  _vm._s(
                                    _vm._f("number_format")(_vm.total_tarjeta)
                                  )
                              )
                            ]),
                            _vm._v(" "),
                            _c("td", { staticClass: "text-xs-right" }, [
                              _vm._v(
                                "$" + _vm._s(_vm._f("number_format")(_vm.total))
                              )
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

/***/ "./resources/js/reporte_ventas/VentaMarca.vue":
/*!****************************************************!*\
  !*** ./resources/js/reporte_ventas/VentaMarca.vue ***!
  \****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _VentaMarca_vue_vue_type_template_id_06b4b388___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./VentaMarca.vue?vue&type=template&id=06b4b388& */ "./resources/js/reporte_ventas/VentaMarca.vue?vue&type=template&id=06b4b388&");
/* harmony import */ var _VentaMarca_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VentaMarca.vue?vue&type=script&lang=js& */ "./resources/js/reporte_ventas/VentaMarca.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _VentaMarca_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _VentaMarca_vue_vue_type_template_id_06b4b388___WEBPACK_IMPORTED_MODULE_0__["render"],
  _VentaMarca_vue_vue_type_template_id_06b4b388___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/reporte_ventas/VentaMarca.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/reporte_ventas/VentaMarca.vue?vue&type=script&lang=js&":
/*!*****************************************************************************!*\
  !*** ./resources/js/reporte_ventas/VentaMarca.vue?vue&type=script&lang=js& ***!
  \*****************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_VentaMarca_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./VentaMarca.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/VentaMarca.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_VentaMarca_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/reporte_ventas/VentaMarca.vue?vue&type=template&id=06b4b388&":
/*!***********************************************************************************!*\
  !*** ./resources/js/reporte_ventas/VentaMarca.vue?vue&type=template&id=06b4b388& ***!
  \***********************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_VentaMarca_vue_vue_type_template_id_06b4b388___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./VentaMarca.vue?vue&type=template&id=06b4b388& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/VentaMarca.vue?vue&type=template&id=06b4b388&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_VentaMarca_vue_vue_type_template_id_06b4b388___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_VentaMarca_vue_vue_type_template_id_06b4b388___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/reporte_ventas/VentaMarcaDetalle.vue":
/*!***********************************************************!*\
  !*** ./resources/js/reporte_ventas/VentaMarcaDetalle.vue ***!
  \***********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _VentaMarcaDetalle_vue_vue_type_template_id_39aa304b___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./VentaMarcaDetalle.vue?vue&type=template&id=39aa304b& */ "./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=template&id=39aa304b&");
/* harmony import */ var _VentaMarcaDetalle_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VentaMarcaDetalle.vue?vue&type=script&lang=js& */ "./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _VentaMarcaDetalle_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _VentaMarcaDetalle_vue_vue_type_template_id_39aa304b___WEBPACK_IMPORTED_MODULE_0__["render"],
  _VentaMarcaDetalle_vue_vue_type_template_id_39aa304b___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/reporte_ventas/VentaMarcaDetalle.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=script&lang=js&":
/*!************************************************************************************!*\
  !*** ./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=script&lang=js& ***!
  \************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_VentaMarcaDetalle_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./VentaMarcaDetalle.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_VentaMarcaDetalle_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=template&id=39aa304b&":
/*!******************************************************************************************!*\
  !*** ./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=template&id=39aa304b& ***!
  \******************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_VentaMarcaDetalle_vue_vue_type_template_id_39aa304b___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./VentaMarcaDetalle.vue?vue&type=template&id=39aa304b& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/reporte_ventas/VentaMarcaDetalle.vue?vue&type=template&id=39aa304b&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_VentaMarcaDetalle_vue_vue_type_template_id_39aa304b___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_VentaMarcaDetalle_vue_vue_type_template_id_39aa304b___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/reporte_ventas/reporte_ventas.js":
/*!*******************************************************!*\
  !*** ./resources/js/reporte_ventas/reporte_ventas.js ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

Vue.component('index', __webpack_require__(/*! ./Index.vue */ "./resources/js/reporte_ventas/Index.vue")["default"]);
Vue.component('venta-marca', __webpack_require__(/*! ./VentaMarca.vue */ "./resources/js/reporte_ventas/VentaMarca.vue")["default"]);
Vue.component('venta-marca-detalle', __webpack_require__(/*! ./VentaMarcaDetalle.vue */ "./resources/js/reporte_ventas/VentaMarcaDetalle.vue")["default"]);
new Vue({
  el: '#app'
});

/***/ }),

/***/ 7:
/*!*************************************************************!*\
  !*** multi ./resources/js/reporte_ventas/reporte_ventas.js ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Applications/MAMP/htdocs/DEV/freelancer/diamante/resources/js/reporte_ventas/reporte_ventas.js */"./resources/js/reporte_ventas/reporte_ventas.js");


/***/ })

/******/ });