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
/******/ 	return __webpack_require__(__webpack_require__.s = 4);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ImportProductoList.vue?vue&type=script&lang=js&":
/*!****************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/ImportProductoList.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************************************************************************************************/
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
/* harmony default export */ __webpack_exports__["default"] = ({
  props: ['marca'],
  data: function data() {
    return {
      dialog: false
    };
  },
  mounted: function mounted() {},
  methods: {
    importProductoList: function importProductoList() {
      var _this = this;

      this.dialog = true;
      /* Reset file input */

      setTimeout(function () {
        _this.$refs.excel.type = 'text';
        _this.$refs.excel.type = 'file';
      }, 1);
    },
    saveProductolistFromExcel: function saveProductolistFromExcel() {
      var _this2 = this;

      if (!confirm('¿Estás seguro?')) {
        return;
      }

      var formData = new FormData();
      formData.append('id_marca', this.marca.id_marca);
      formData.append('excel', this.$refs.excel.files[0]);
      this.$root.block_ui();
      axios.post('productos/saveProductolistFromExcel', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }).then(function (response) {
        _this2.dialog = false;
        Global.$emit('getProductoList');

        _this2.$root.show_message('success', 'Los productos fueron importados correctamente');
      })["catch"](function (error) {
        _this2.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this2.$root.unblock_ui();
      });
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/Index.vue?vue&type=script&lang=js&":
/*!***************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/Index.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************************************************************************************/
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
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      currentMarca: '',
      marcaList: [],
      status: 1,
      search: '',
      productoList: []
    };
  },
  mounted: function mounted() {
    var _this = this;

    this.getData();
    Global.$on('getProductoList', function () {
      _this.getProductoList();
    });
  },
  methods: {
    customSort: function customSort(items, index, isDesc) {
      items.sort(function (a, b) {
        if (index === 'id_producto') {
          if (!isDesc) {
            return parseInt(a[index]) < parseInt(b[index]) ? -1 : 1;
          } else {
            return parseInt(b[index]) < parseInt(a[index]) ? -1 : 1;
          }
        } else {
          if (!isDesc) {
            return a[index] < b[index] ? -1 : 1;
          } else {
            return b[index] < a[index] ? -1 : 1;
          }
        }
      });
      return items;
    },
    getData: function getData() {
      var _this2 = this;

      this.block_ui();
      axios.post('productos/getData').then(function (response) {
        _this2.marcaList = response.data['marcaList'];
      })["catch"](function (error) {
        _this2.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this2.unblock_ui();
      });
    },
    getProductoList: function getProductoList() {
      var _this3 = this;

      if (this.currentMarca != '' && this.currentMarca != null) {
        this.$root.block_ui();
        axios.post('productos/getProductoList', {
          'id_marca': this.currentMarca.id_marca,
          'status': this.status
        }).then(function (response) {
          _this3.search = '';
          _this3.productoList = response.data;
        })["catch"](function (error) {
          _this3.$root.show_message('error', 'Oops! Algo salió mal');
        }).then(function () {
          _this3.$root.unblock_ui();
        });
      }
    },
    getProductoStock: function getProductoStock(id_producto) {
      Global.$emit('getProductoStock', id_producto);
    },
    addProductoStock: function addProductoStock(id_producto) {
      Global.$emit('addProductoStock', id_producto);
    },
    removeProductoStock: function removeProductoStock(id_producto) {
      Global.$emit('removeProductoStock', id_producto);
    },
    editProducto: function editProducto(id_producto) {
      Global.$emit('editProducto', id_producto);
    },
    deleteProducto: function deleteProducto(id_producto) {
      var _this4 = this;

      if (confirm("¿Estás seguro?")) {
        this.$root.block_ui();
        axios.post('productos/deleteProducto', {
          id_producto: id_producto
        }).then(function (response) {
          _this4.getProductoList();

          _this4.$root.show_message('success', 'El producto fue eliminado correctamente');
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

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/Producto.vue?vue&type=script&lang=js&":
/*!******************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/Producto.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************************************************************************************/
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
/* harmony default export */ __webpack_exports__["default"] = ({
  props: ['marca'],
  data: function data() {
    return {
      dialog: false,
      producto: {},
      saveUrl: '',

      /* Form Rules */
      required: function required(v) {
        return !!v || 'Este campo es obligatorio';
      },
      maxChars: function maxChars(v) {
        return !!v && v.length <= 255 || 'Debes escribir menos de 255 caracteres';
      }
    };
  },
  mounted: function mounted() {
    var _this = this;

    Global.$on('editProducto', function (id_producto) {
      _this.editProducto(id_producto);
    });
  },
  methods: {
    newProducto: function newProducto() {
      var _this2 = this;

      this.producto = {
        status: true,
        id_marca: this.marca.id_marca
      };
      this.dialog = true;
      this.saveUrl = 'productos/insertProducto';
      setTimeout(function () {
        _this2.$refs.productoForm.resetValidation();
      }, 1);
      setTimeout(function () {
        $(_this2.$refs.productoNombre.$el).find('input').focus();
      }, 200);
    },
    editProducto: function editProducto(id_producto) {
      var _this3 = this;

      this.saveUrl = 'productos/updateProducto';
      this.$root.block_ui();
      axios.post('productos/getProducto', {
        id_producto: id_producto
      }).then(function (response) {
        _this3.producto = response.data;
        _this3.dialog = true;
        setTimeout(function () {
          $(_this3.$refs.productoNombre.$el).find('input').focus();
        }, 200);
        setTimeout(function () {
          _this3.$refs.productoForm.resetValidation();
        }, 1);
      })["catch"](function (error) {
        _this3.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this3.$root.unblock_ui();
      });
    },
    saveProducto: function saveProducto() {
      var _this4 = this;

      if (this.$refs.productoForm.validate()) {
        this.$root.block_ui();
        axios.post(this.saveUrl, {
          'producto': this.producto
        }).then(function (response) {
          _this4.dialog = false;
          Global.$emit('getProductoList');

          _this4.$root.show_message('success', 'El producto fue guardado correctamente');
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

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockAdd.vue?vue&type=script&lang=js&":
/*!**************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/ProductoStockAdd.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************************************************************************************************/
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
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      dialog: false,
      current_id_product: '',
      cbarra: '',
      productoStockList: [],
      id_producto_stock: 1
    };
  },
  mounted: function mounted() {
    var _this = this;

    Global.$on('addProductoStock', function (id_producto) {
      _this.addProductoStock(id_producto);
    });
  },
  methods: {
    addProductoStock: function addProductoStock(id_producto) {
      var _this2 = this;

      this.current_id_product = id_producto;
      this.cbarra = '';
      this.dialog = true;
      this.productoStockList = [];
      this.id_producto_stock = 1;
      setTimeout(function () {
        _this2.$refs.cbarra.focus();
      }, 200);
    },
    newCbarra: function newCbarra() {
      this.productoStockList.push({
        id_producto_stock: this.id_producto_stock++,
        id_producto: this.current_id_product,
        cbarra: this.cbarra
      });
      this.cbarra = '';
    },
    deleteCbarra: function deleteCbarra(id_producto_stock) {
      this.productoStockList = this.productoStockList.filter(function (obj) {
        return obj.id_producto_stock + '' != id_producto_stock + '';
      });
    },
    insertProductoStockList: function insertProductoStockList(id_producto) {
      var _this3 = this;

      if (this.productoStockList.length == 0) {
        alert('Debes agregar algún producto');
        return;
      }

      this.$root.block_ui();
      axios.post('productos/insertProductoStockList', {
        'id_producto': this.current_id_product,
        'productoStockList': this.productoStockList
      }).then(function (response) {
        if (response.data == '') {
          // no errors
          _this3.dialog = false;
          Global.$emit('getProductoList');

          _this3.$root.show_message('success', 'La existencia del producto fue guardada correctamente');
        } else {
          // errors found :(
          _this3.$root.show_message('error', response.data);
        }
      })["catch"](function (error) {
        _this3.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this3.$root.unblock_ui();
      });
    }
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockGet.vue?vue&type=script&lang=js&":
/*!**************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/ProductoStockGet.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************************************************************************************************/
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
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      dialog: false,
      current_id_product: '',
      productoStockList: []
    };
  },
  mounted: function mounted() {
    var _this = this;

    Global.$on('getProductoStock', function (id_producto) {
      _this.getProductoStock(id_producto);
    });
  },
  methods: {
    getProductoStock: function getProductoStock(id_producto) {
      var _this2 = this;

      this.current_id_product = id_producto;
      this.$root.block_ui();
      axios.post('productos/getProductoStockList', {
        id_producto: id_producto
      }).then(function (response) {
        _this2.productoStockList = response.data;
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

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockRemove.vue?vue&type=script&lang=js&":
/*!*****************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/ProductoStockRemove.vue?vue&type=script&lang=js& ***!
  \*****************************************************************************************************************************************************************************/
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
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      dialog: false,
      motivo: '',
      current_id_product: '',
      productoStockList: [],
      productoStockList_todelete: []
    };
  },
  mounted: function mounted() {
    var _this = this;

    Global.$on('removeProductoStock', function (id_producto) {
      _this.removeProductoStock(id_producto);
    });
  },
  methods: {
    removeProductoStock: function removeProductoStock(id_producto) {
      var _this2 = this;

      this.current_id_product = id_producto;
      this.motivo = '';
      this.productoStockList_todelete = [];
      this.$root.block_ui();
      axios.post('productos/getProductoStockList', {
        id_producto: id_producto
      }).then(function (response) {
        _this2.productoStockList = response.data;
        _this2.dialog = true;
        setTimeout(function () {
          _this2.$refs.motivo.focus();
        }, 200);
      })["catch"](function (error) {
        _this2.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this2.$root.unblock_ui();
      });
    },
    deleteCbarra: function deleteCbarra(id_producto_stock) {
      this.productoStockList_todelete.push({
        id_producto_stock: id_producto_stock
      });
      this.productoStockList = this.productoStockList.filter(function (obj) {
        return obj.id_producto_stock + '' != id_producto_stock + '';
      });
    },
    deleteProductoStockList: function deleteProductoStockList(id_producto) {
      var _this3 = this;

      if (this.motivo == '') {
        alert('El motivo es obligatorio');
        return;
      }

      if (this.productoStockList_todelete.length == 0) {
        alert('Debes eliminar al menos 1 código de barras');
        return;
      }

      this.$root.block_ui();
      axios.post('productos/deleteProductoStockList', {
        'id_producto': this.current_id_product,
        'productoStockList': this.productoStockList_todelete,
        'motivo': this.motivo
      }).then(function (response) {
        if (response.data == '') {
          // no errors
          _this3.dialog = false;
          Global.$emit('getProductoList');

          _this3.$root.show_message('success', 'La existencia del producto fue guardada correctamente');
        } else {
          // errors found :(
          _this3.$root.show_message('error', response.data);
        }
      })["catch"](function (error) {
        _this3.$root.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this3.$root.unblock_ui();
      });
    }
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ImportProductoList.vue?vue&type=template&id=722f4efd&":
/*!********************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/ImportProductoList.vue?vue&type=template&id=722f4efd& ***!
  \********************************************************************************************************************************************************************************************************************/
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
        { staticClass: "text-right" },
        [
          _c("br"),
          _vm._v(" "),
          _c(
            "v-btn",
            {
              attrs: { color: "info ma-0", small: "", "text-right": "" },
              on: {
                click: function($event) {
                  return _vm.importProductoList()
                }
              }
            },
            [
              _c("v-icon", { attrs: { left: "", dark: "" } }, [
                _vm._v("cloud_upload")
              ]),
              _vm._v(" \n            Importar Productos Nuevos\n        ")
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
          attrs: { width: "500px" },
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
                _vm._v("Subir Excel")
              ]),
              _vm._v(" "),
              _c("v-container", [
                _c("input", {
                  ref: "excel",
                  attrs: { type: "file", accept: ".xlsx, .xls, .csv" }
                })
              ]),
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
                    [_vm._v("Cancelar")]
                  ),
                  _vm._v(" "),
                  _c(
                    "v-btn",
                    {
                      attrs: { text: "" },
                      on: {
                        click: function($event) {
                          return _vm.saveProductolistFromExcel()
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

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/Index.vue?vue&type=template&id=6bf44fa8&":
/*!*******************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/Index.vue?vue&type=template&id=6bf44fa8& ***!
  \*******************************************************************************************************************************************************************************************************/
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
      _c("h1", [_vm._v("Productos")]),
      _vm._v(" "),
      _c("br"),
      _vm._v(" "),
      _c("v-combobox", {
        attrs: {
          items: _vm.marcaList,
          "item-text": "marca",
          label: "Marca",
          "prepend-icon": "loyalty"
        },
        on: {
          change: function($event) {
            return _vm.getProductoList()
          }
        },
        model: {
          value: _vm.currentMarca,
          callback: function($$v) {
            _vm.currentMarca = $$v
          },
          expression: "currentMarca"
        }
      }),
      _vm._v(" "),
      _vm.currentMarca == "" || _vm.currentMarca == null
        ? _c(
            "v-alert",
            {
              attrs: { value: true, color: "info", icon: "info", outlined: "" }
            },
            [_vm._v("\n        Selecciona una marca\n    ")]
          )
        : _vm._e(),
      _vm._v(" "),
      _vm.currentMarca != "" && _vm.currentMarca != null
        ? _c(
            "v-card",
            [
              _c(
                "v-card-title",
                { staticClass: "pa-0" },
                [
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
                                  "append-icon": "search",
                                  label: "Buscar",
                                  "single-line": "",
                                  "hide-details": "",
                                  filled: ""
                                },
                                model: {
                                  value: _vm.search,
                                  callback: function($$v) {
                                    _vm.search = $$v
                                  },
                                  expression: "search"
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
                              _c("v-select", {
                                attrs: {
                                  "hide-details": "",
                                  items: [
                                    { value: 1, text: "Activo" },
                                    { value: 0, text: "Inactivo" }
                                  ],
                                  "item-text": "text",
                                  "item-value": "value",
                                  label: "Status",
                                  filled: ""
                                },
                                on: {
                                  change: function($event) {
                                    return _vm.getProductoList()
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
                  )
                ],
                1
              ),
              _vm._v(" "),
              _c("v-data-table", {
                attrs: {
                  headers: [
                    { text: "ID", value: "id_producto" },
                    { text: "Nombre", value: "nombre", width: "25%" },
                    { text: "Descripción", value: "descripcion", width: "35%" },
                    { text: "Precio", value: "precio" },
                    {
                      text: "Existencia",
                      value: "existencia",
                      align: "center"
                    },
                    {
                      text: "Acciones",
                      value: "acciones",
                      align: "center",
                      sortable: false
                    }
                  ],
                  items: _vm.productoList,
                  search: _vm.search,
                  "sort-by": "id_producto",
                  "sort-desc": true,
                  "hide-default-footer": "",
                  "disable-pagination": ""
                },
                scopedSlots: _vm._u(
                  [
                    {
                      key: "item.existencia",
                      fn: function(ref) {
                        var item = ref.item
                        return [
                          _vm._v(
                            "\n                " +
                              _vm._s(item.producto_stock_list.length) +
                              "\n            "
                          )
                        ]
                      }
                    },
                    {
                      key: "item.acciones",
                      fn: function(ref) {
                        var item = ref.item
                        return [
                          _c(
                            "button",
                            {
                              staticClass:
                                "mr-0 ml-0 v-btn v-btn--flat v-btn--icon v-btn--round theme--light v-size--default",
                              attrs: { type: "button" },
                              on: {
                                click: function($event) {
                                  return _vm.getProductoStock(item.id_producto)
                                }
                              }
                            },
                            [
                              _c("span", { staticClass: "v-btn__content" }, [
                                _c(
                                  "i",
                                  {
                                    staticClass:
                                      "v-icon notranslate material-icons theme--light",
                                    staticStyle: { "font-size": "16px" },
                                    attrs: { "aria-hidden": "true" }
                                  },
                                  [_vm._v("list_alt")]
                                )
                              ])
                            ]
                          ),
                          _vm._v(" "),
                          _c(
                            "button",
                            {
                              staticClass:
                                "mr-0 ml-0 v-btn v-btn--flat v-btn--icon v-btn--round theme--light v-size--default",
                              attrs: { type: "button" },
                              on: {
                                click: function($event) {
                                  return _vm.addProductoStock(item.id_producto)
                                }
                              }
                            },
                            [
                              _c("span", { staticClass: "v-btn__content" }, [
                                _c(
                                  "i",
                                  {
                                    staticClass:
                                      "v-icon notranslate material-icons theme--light",
                                    staticStyle: { "font-size": "16px" },
                                    attrs: { "aria-hidden": "true" }
                                  },
                                  [_vm._v("cloud_upload")]
                                )
                              ])
                            ]
                          ),
                          _vm._v(" "),
                          _c(
                            "button",
                            {
                              staticClass:
                                "mr-0 ml-0 v-btn v-btn--flat v-btn--icon v-btn--round theme--light v-size--default",
                              attrs: { type: "button" },
                              on: {
                                click: function($event) {
                                  return _vm.removeProductoStock(
                                    item.id_producto
                                  )
                                }
                              }
                            },
                            [
                              _c("span", { staticClass: "v-btn__content" }, [
                                _c(
                                  "i",
                                  {
                                    staticClass:
                                      "v-icon notranslate material-icons theme--light",
                                    staticStyle: { "font-size": "16px" },
                                    attrs: { "aria-hidden": "true" }
                                  },
                                  [_vm._v("cloud_download")]
                                )
                              ])
                            ]
                          ),
                          _vm._v(" "),
                          _c(
                            "button",
                            {
                              staticClass:
                                "mr-0 ml-0 v-btn v-btn--flat v-btn--icon v-btn--round theme--light v-size--default",
                              attrs: { type: "button" },
                              on: {
                                click: function($event) {
                                  return _vm.editProducto(item.id_producto)
                                }
                              }
                            },
                            [
                              _c("span", { staticClass: "v-btn__content" }, [
                                _c(
                                  "i",
                                  {
                                    staticClass:
                                      "v-icon notranslate material-icons theme--light",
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
                                "mr-0 ml-0 v-btn v-btn--flat v-btn--icon v-btn--round theme--light v-size--default",
                              attrs: { type: "button" },
                              on: {
                                click: function($event) {
                                  return _vm.deleteProducto(item.id_producto)
                                }
                              }
                            },
                            [
                              _c("span", { staticClass: "v-btn__content" }, [
                                _c(
                                  "i",
                                  {
                                    staticClass:
                                      "v-icon notranslate material-icons theme--light",
                                    staticStyle: { "font-size": "16px" },
                                    attrs: { "aria-hidden": "true" }
                                  },
                                  [_vm._v("delete")]
                                )
                              ])
                            ]
                          )
                        ]
                      }
                    }
                  ],
                  null,
                  false,
                  2649333094
                )
              })
            ],
            1
          )
        : _vm._e(),
      _vm._v(" "),
      _c(
        "div",
        {
          directives: [
            {
              name: "show",
              rawName: "v-show",
              value: _vm.currentMarca != "" && _vm.currentMarca != null,
              expression: "currentMarca!='' && currentMarca!=null"
            }
          ]
        },
        [
          _c("producto", { attrs: { marca: _vm.currentMarca } }),
          _vm._v(" "),
          _c("import-producto-list", { attrs: { marca: _vm.currentMarca } }),
          _vm._v(" "),
          _c("producto-stock-get"),
          _vm._v(" "),
          _c("producto-stock-add"),
          _vm._v(" "),
          _c("producto-stock-remove")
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

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/Producto.vue?vue&type=template&id=1f76940c&":
/*!**********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/Producto.vue?vue&type=template&id=1f76940c& ***!
  \**********************************************************************************************************************************************************************************************************/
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
              return _vm.newProducto()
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
                _vm._v("Producto")
              ]),
              _vm._v(" "),
              _c(
                "v-form",
                { ref: "productoForm" },
                [
                  _c(
                    "v-container",
                    { attrs: { "grid-list-xl": "" } },
                    [
                      _c(
                        "v-row",
                        { attrs: { dense: "" } },
                        [
                          _c(
                            "v-col",
                            { attrs: { cols: "12", sm: "12", md: "6" } },
                            [
                              _c("v-text-field", {
                                ref: "productoNombre",
                                attrs: {
                                  rules: [_vm.required, _vm.maxChars],
                                  label: "Nombre"
                                },
                                model: {
                                  value: _vm.producto.nombre,
                                  callback: function($$v) {
                                    _vm.$set(_vm.producto, "nombre", $$v)
                                  },
                                  expression: "producto.nombre"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-col",
                            { attrs: { cols: "12", sm: "12", md: "6" } },
                            [
                              _c("v-text-field", {
                                attrs: { label: "Descripción" },
                                model: {
                                  value: _vm.producto.descripcion,
                                  callback: function($$v) {
                                    _vm.$set(_vm.producto, "descripcion", $$v)
                                  },
                                  expression: "producto.descripcion"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-col",
                            { attrs: { cols: "12", sm: "12", md: "6" } },
                            [
                              _c("v-text-field", {
                                attrs: {
                                  rules: [_vm.required, _vm.maxChars],
                                  label: "Precio"
                                },
                                model: {
                                  value: _vm.producto.precio,
                                  callback: function($$v) {
                                    _vm.$set(_vm.producto, "precio", $$v)
                                  },
                                  expression: "producto.precio"
                                }
                              })
                            ],
                            1
                          ),
                          _vm._v(" "),
                          _c(
                            "v-col",
                            { attrs: { cols: "12", sm: "12", md: "6" } },
                            [
                              _c("v-switch", {
                                attrs: { label: "Status" },
                                model: {
                                  value: _vm.producto.status,
                                  callback: function($$v) {
                                    _vm.$set(_vm.producto, "status", $$v)
                                  },
                                  expression: "producto.status"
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
                      attrs: { text: "", color: "primary" },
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
                      attrs: { text: "" },
                      on: {
                        click: function($event) {
                          return _vm.saveProducto()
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

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockAdd.vue?vue&type=template&id=34056445&":
/*!******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/ProductoStockAdd.vue?vue&type=template&id=34056445& ***!
  \******************************************************************************************************************************************************************************************************************/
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
          attrs: { width: "500px" },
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
                _vm._v("Agregar Existencia")
              ]),
              _vm._v(" "),
              _c(
                "v-container",
                [
                  _c("v-text-field", {
                    ref: "cbarra",
                    attrs: { label: "Código de Barra" },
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
                        return _vm.newCbarra()
                      }
                    },
                    model: {
                      value: _vm.cbarra,
                      callback: function($$v) {
                        _vm.cbarra = $$v
                      },
                      expression: "cbarra"
                    }
                  }),
                  _vm._v(" "),
                  _vm._l(_vm.productoStockList, function(row) {
                    return _c(
                      "v-chip",
                      {
                        key: row.id_producto_stock,
                        staticClass: "ma-1",
                        attrs: { close: "" },
                        on: {
                          "click:close": function($event) {
                            return _vm.deleteCbarra(row.id_producto_stock)
                          }
                        }
                      },
                      [
                        _vm._v(
                          "\n                        " +
                            _vm._s(row.cbarra) +
                            "\n                    "
                        )
                      ]
                    )
                  }),
                  _vm._v(" "),
                  _vm.productoStockList.length == 0
                    ? _c(
                        "v-alert",
                        {
                          attrs: {
                            value: true,
                            color: "info",
                            icon: "info",
                            outlined: ""
                          }
                        },
                        [
                          _vm._v(
                            "\n                        Escanea un código de barra\n                    "
                          )
                        ]
                      )
                    : _vm._e()
                ],
                2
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
                    [_vm._v("Cancelar")]
                  ),
                  _vm._v(" "),
                  _c(
                    "v-btn",
                    {
                      attrs: { text: "" },
                      on: {
                        click: function($event) {
                          return _vm.insertProductoStockList()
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

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockGet.vue?vue&type=template&id=7401187a&":
/*!******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/ProductoStockGet.vue?vue&type=template&id=7401187a& ***!
  \******************************************************************************************************************************************************************************************************************/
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
          attrs: { width: "500px" },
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
                _vm._v("Existencia Actual")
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
                          _vm._v("Fecha")
                        ])
                      ])
                    ]),
                    _vm._v(" "),
                    _c(
                      "tbody",
                      _vm._l(_vm.productoStockList, function(item) {
                        return _c("tr", { key: item.name }, [
                          _c("td", [_vm._v(_vm._s(item.cbarra))]),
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

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockRemove.vue?vue&type=template&id=be0947e0&":
/*!*********************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/productos/ProductoStockRemove.vue?vue&type=template&id=be0947e0& ***!
  \*********************************************************************************************************************************************************************************************************************/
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
          attrs: { width: "500px" },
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
                _vm._v("Eliminar Existencia")
              ]),
              _vm._v(" "),
              _c(
                "v-container",
                [
                  _c("v-text-field", {
                    ref: "motivo",
                    attrs: { label: "Motivo" },
                    model: {
                      value: _vm.motivo,
                      callback: function($$v) {
                        _vm.motivo = $$v
                      },
                      expression: "motivo"
                    }
                  }),
                  _vm._v(" "),
                  _vm._l(_vm.productoStockList, function(row) {
                    return _c(
                      "v-chip",
                      {
                        key: row.idProductoStock,
                        staticClass: "ma-1",
                        attrs: { close: "" },
                        on: {
                          "click:close": function($event) {
                            return _vm.deleteCbarra(row.id_producto_stock)
                          }
                        }
                      },
                      [
                        _vm._v(
                          "\n                    " +
                            _vm._s(row.cbarra) +
                            "\n                "
                        )
                      ]
                    )
                  }),
                  _vm._v(" "),
                  _vm.productoStockList.length == 0
                    ? _c(
                        "v-alert",
                        {
                          attrs: {
                            value: true,
                            color: "info",
                            icon: "info",
                            outlined: ""
                          }
                        },
                        [
                          _vm._v(
                            "\n                    No hay productos en existencia\n                "
                          )
                        ]
                      )
                    : _vm._e()
                ],
                2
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
                    [_vm._v("Cancelar")]
                  ),
                  _vm._v(" "),
                  _c(
                    "v-btn",
                    {
                      attrs: { text: "" },
                      on: {
                        click: function($event) {
                          return _vm.deleteProductoStockList()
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

/***/ "./resources/js/productos/ImportProductoList.vue":
/*!*******************************************************!*\
  !*** ./resources/js/productos/ImportProductoList.vue ***!
  \*******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ImportProductoList_vue_vue_type_template_id_722f4efd___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ImportProductoList.vue?vue&type=template&id=722f4efd& */ "./resources/js/productos/ImportProductoList.vue?vue&type=template&id=722f4efd&");
/* harmony import */ var _ImportProductoList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ImportProductoList.vue?vue&type=script&lang=js& */ "./resources/js/productos/ImportProductoList.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _ImportProductoList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _ImportProductoList_vue_vue_type_template_id_722f4efd___WEBPACK_IMPORTED_MODULE_0__["render"],
  _ImportProductoList_vue_vue_type_template_id_722f4efd___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/productos/ImportProductoList.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/productos/ImportProductoList.vue?vue&type=script&lang=js&":
/*!********************************************************************************!*\
  !*** ./resources/js/productos/ImportProductoList.vue?vue&type=script&lang=js& ***!
  \********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ImportProductoList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./ImportProductoList.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ImportProductoList.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ImportProductoList_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/productos/ImportProductoList.vue?vue&type=template&id=722f4efd&":
/*!**************************************************************************************!*\
  !*** ./resources/js/productos/ImportProductoList.vue?vue&type=template&id=722f4efd& ***!
  \**************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ImportProductoList_vue_vue_type_template_id_722f4efd___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./ImportProductoList.vue?vue&type=template&id=722f4efd& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ImportProductoList.vue?vue&type=template&id=722f4efd&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ImportProductoList_vue_vue_type_template_id_722f4efd___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ImportProductoList_vue_vue_type_template_id_722f4efd___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/productos/Index.vue":
/*!******************************************!*\
  !*** ./resources/js/productos/Index.vue ***!
  \******************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Index_vue_vue_type_template_id_6bf44fa8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Index.vue?vue&type=template&id=6bf44fa8& */ "./resources/js/productos/Index.vue?vue&type=template&id=6bf44fa8&");
/* harmony import */ var _Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Index.vue?vue&type=script&lang=js& */ "./resources/js/productos/Index.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _Index_vue_vue_type_template_id_6bf44fa8___WEBPACK_IMPORTED_MODULE_0__["render"],
  _Index_vue_vue_type_template_id_6bf44fa8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/productos/Index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/productos/Index.vue?vue&type=script&lang=js&":
/*!*******************************************************************!*\
  !*** ./resources/js/productos/Index.vue?vue&type=script&lang=js& ***!
  \*******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/Index.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/productos/Index.vue?vue&type=template&id=6bf44fa8&":
/*!*************************************************************************!*\
  !*** ./resources/js/productos/Index.vue?vue&type=template&id=6bf44fa8& ***!
  \*************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_6bf44fa8___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./Index.vue?vue&type=template&id=6bf44fa8& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/Index.vue?vue&type=template&id=6bf44fa8&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_6bf44fa8___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Index_vue_vue_type_template_id_6bf44fa8___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/productos/Producto.vue":
/*!*********************************************!*\
  !*** ./resources/js/productos/Producto.vue ***!
  \*********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Producto_vue_vue_type_template_id_1f76940c___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Producto.vue?vue&type=template&id=1f76940c& */ "./resources/js/productos/Producto.vue?vue&type=template&id=1f76940c&");
/* harmony import */ var _Producto_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Producto.vue?vue&type=script&lang=js& */ "./resources/js/productos/Producto.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Producto_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _Producto_vue_vue_type_template_id_1f76940c___WEBPACK_IMPORTED_MODULE_0__["render"],
  _Producto_vue_vue_type_template_id_1f76940c___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/productos/Producto.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/productos/Producto.vue?vue&type=script&lang=js&":
/*!**********************************************************************!*\
  !*** ./resources/js/productos/Producto.vue?vue&type=script&lang=js& ***!
  \**********************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Producto_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./Producto.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/Producto.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_Producto_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/productos/Producto.vue?vue&type=template&id=1f76940c&":
/*!****************************************************************************!*\
  !*** ./resources/js/productos/Producto.vue?vue&type=template&id=1f76940c& ***!
  \****************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Producto_vue_vue_type_template_id_1f76940c___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./Producto.vue?vue&type=template&id=1f76940c& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/Producto.vue?vue&type=template&id=1f76940c&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Producto_vue_vue_type_template_id_1f76940c___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Producto_vue_vue_type_template_id_1f76940c___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/productos/ProductoStockAdd.vue":
/*!*****************************************************!*\
  !*** ./resources/js/productos/ProductoStockAdd.vue ***!
  \*****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ProductoStockAdd_vue_vue_type_template_id_34056445___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ProductoStockAdd.vue?vue&type=template&id=34056445& */ "./resources/js/productos/ProductoStockAdd.vue?vue&type=template&id=34056445&");
/* harmony import */ var _ProductoStockAdd_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ProductoStockAdd.vue?vue&type=script&lang=js& */ "./resources/js/productos/ProductoStockAdd.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _ProductoStockAdd_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _ProductoStockAdd_vue_vue_type_template_id_34056445___WEBPACK_IMPORTED_MODULE_0__["render"],
  _ProductoStockAdd_vue_vue_type_template_id_34056445___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/productos/ProductoStockAdd.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/productos/ProductoStockAdd.vue?vue&type=script&lang=js&":
/*!******************************************************************************!*\
  !*** ./resources/js/productos/ProductoStockAdd.vue?vue&type=script&lang=js& ***!
  \******************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockAdd_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./ProductoStockAdd.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockAdd.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockAdd_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/productos/ProductoStockAdd.vue?vue&type=template&id=34056445&":
/*!************************************************************************************!*\
  !*** ./resources/js/productos/ProductoStockAdd.vue?vue&type=template&id=34056445& ***!
  \************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockAdd_vue_vue_type_template_id_34056445___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./ProductoStockAdd.vue?vue&type=template&id=34056445& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockAdd.vue?vue&type=template&id=34056445&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockAdd_vue_vue_type_template_id_34056445___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockAdd_vue_vue_type_template_id_34056445___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/productos/ProductoStockGet.vue":
/*!*****************************************************!*\
  !*** ./resources/js/productos/ProductoStockGet.vue ***!
  \*****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ProductoStockGet_vue_vue_type_template_id_7401187a___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ProductoStockGet.vue?vue&type=template&id=7401187a& */ "./resources/js/productos/ProductoStockGet.vue?vue&type=template&id=7401187a&");
/* harmony import */ var _ProductoStockGet_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ProductoStockGet.vue?vue&type=script&lang=js& */ "./resources/js/productos/ProductoStockGet.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _ProductoStockGet_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _ProductoStockGet_vue_vue_type_template_id_7401187a___WEBPACK_IMPORTED_MODULE_0__["render"],
  _ProductoStockGet_vue_vue_type_template_id_7401187a___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/productos/ProductoStockGet.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/productos/ProductoStockGet.vue?vue&type=script&lang=js&":
/*!******************************************************************************!*\
  !*** ./resources/js/productos/ProductoStockGet.vue?vue&type=script&lang=js& ***!
  \******************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockGet_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./ProductoStockGet.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockGet.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockGet_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/productos/ProductoStockGet.vue?vue&type=template&id=7401187a&":
/*!************************************************************************************!*\
  !*** ./resources/js/productos/ProductoStockGet.vue?vue&type=template&id=7401187a& ***!
  \************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockGet_vue_vue_type_template_id_7401187a___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./ProductoStockGet.vue?vue&type=template&id=7401187a& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockGet.vue?vue&type=template&id=7401187a&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockGet_vue_vue_type_template_id_7401187a___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockGet_vue_vue_type_template_id_7401187a___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/productos/ProductoStockRemove.vue":
/*!********************************************************!*\
  !*** ./resources/js/productos/ProductoStockRemove.vue ***!
  \********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ProductoStockRemove_vue_vue_type_template_id_be0947e0___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ProductoStockRemove.vue?vue&type=template&id=be0947e0& */ "./resources/js/productos/ProductoStockRemove.vue?vue&type=template&id=be0947e0&");
/* harmony import */ var _ProductoStockRemove_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ProductoStockRemove.vue?vue&type=script&lang=js& */ "./resources/js/productos/ProductoStockRemove.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _ProductoStockRemove_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _ProductoStockRemove_vue_vue_type_template_id_be0947e0___WEBPACK_IMPORTED_MODULE_0__["render"],
  _ProductoStockRemove_vue_vue_type_template_id_be0947e0___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/productos/ProductoStockRemove.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/productos/ProductoStockRemove.vue?vue&type=script&lang=js&":
/*!*********************************************************************************!*\
  !*** ./resources/js/productos/ProductoStockRemove.vue?vue&type=script&lang=js& ***!
  \*********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockRemove_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./ProductoStockRemove.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockRemove.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockRemove_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/productos/ProductoStockRemove.vue?vue&type=template&id=be0947e0&":
/*!***************************************************************************************!*\
  !*** ./resources/js/productos/ProductoStockRemove.vue?vue&type=template&id=be0947e0& ***!
  \***************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockRemove_vue_vue_type_template_id_be0947e0___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./ProductoStockRemove.vue?vue&type=template&id=be0947e0& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/productos/ProductoStockRemove.vue?vue&type=template&id=be0947e0&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockRemove_vue_vue_type_template_id_be0947e0___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ProductoStockRemove_vue_vue_type_template_id_be0947e0___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/productos/productos.js":
/*!*********************************************!*\
  !*** ./resources/js/productos/productos.js ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

Vue.component('index', __webpack_require__(/*! ./Index.vue */ "./resources/js/productos/Index.vue")["default"]);
Vue.component('import-producto-list', __webpack_require__(/*! ./ImportProductoList.vue */ "./resources/js/productos/ImportProductoList.vue")["default"]);
Vue.component('producto', __webpack_require__(/*! ./Producto.vue */ "./resources/js/productos/Producto.vue")["default"]);
Vue.component('producto-stock-get', __webpack_require__(/*! ./ProductoStockGet.vue */ "./resources/js/productos/ProductoStockGet.vue")["default"]);
Vue.component('producto-stock-add', __webpack_require__(/*! ./ProductoStockAdd.vue */ "./resources/js/productos/ProductoStockAdd.vue")["default"]);
Vue.component('producto-stock-remove', __webpack_require__(/*! ./ProductoStockRemove.vue */ "./resources/js/productos/ProductoStockRemove.vue")["default"]);
new Vue({
  el: '#app',
  vuetify: new Vuetify({
    icons: {
      iconfont: 'mdiSvg'
    }
  })
});

/***/ }),

/***/ 4:
/*!***************************************************!*\
  !*** multi ./resources/js/productos/productos.js ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Applications/MAMP/htdocs/DEV/freelancer/diamante/resources/js/productos/productos.js */"./resources/js/productos/productos.js");


/***/ })

/******/ });