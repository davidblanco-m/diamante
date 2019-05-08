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
/******/ 	return __webpack_require__(__webpack_require__.s = 1);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/ExampleComponent.vue?vue&type=script&lang=js&":
/*!***************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib??ref--4-0!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/ExampleComponent.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************************************************************************************************/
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
/* harmony default export */ __webpack_exports__["default"] = ({
  data: function data() {
    return {
      test: 'oli'
    };
  },
  mounted: function mounted() {
    console.log('Component mounted.');
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/ExampleComponent.vue?vue&type=template&id=299e239e&":
/*!*******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/components/ExampleComponent.vue?vue&type=template&id=299e239e& ***!
  \*******************************************************************************************************************************************************************************************************************/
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
  return _c("div", { staticClass: "container" }, [
    _c("div", { staticClass: "row justify-content-center" }, [
      _c("div", { staticClass: "col-md-8" }, [
        _c("div", { staticClass: "card" }, [
          _c("div", { staticClass: "card-header" }, [
            _vm._v("Example Component")
          ]),
          _vm._v(" "),
          _c(
            "div",
            { staticClass: "card-body" },
            [
              _vm._v(
                "\n                    I'm an example component.\n                    "
              ),
              _c("v-text-field", {
                ref: "productoNombre",
                attrs: { label: "Nombre" },
                model: {
                  value: _vm.test,
                  callback: function($$v) {
                    _vm.test = $$v
                  },
                  expression: "test"
                }
              })
            ],
            1
          )
        ])
      ])
    ])
  ])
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

/***/ "./resources/js/components/ExampleComponent.vue":
/*!******************************************************!*\
  !*** ./resources/js/components/ExampleComponent.vue ***!
  \******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ExampleComponent_vue_vue_type_template_id_299e239e___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ExampleComponent.vue?vue&type=template&id=299e239e& */ "./resources/js/components/ExampleComponent.vue?vue&type=template&id=299e239e&");
/* harmony import */ var _ExampleComponent_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ExampleComponent.vue?vue&type=script&lang=js& */ "./resources/js/components/ExampleComponent.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _ExampleComponent_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _ExampleComponent_vue_vue_type_template_id_299e239e___WEBPACK_IMPORTED_MODULE_0__["render"],
  _ExampleComponent_vue_vue_type_template_id_299e239e___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/components/ExampleComponent.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/components/ExampleComponent.vue?vue&type=script&lang=js&":
/*!*******************************************************************************!*\
  !*** ./resources/js/components/ExampleComponent.vue?vue&type=script&lang=js& ***!
  \*******************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ExampleComponent_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib??ref--4-0!../../../node_modules/vue-loader/lib??vue-loader-options!./ExampleComponent.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/ExampleComponent.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_ref_4_0_node_modules_vue_loader_lib_index_js_vue_loader_options_ExampleComponent_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/components/ExampleComponent.vue?vue&type=template&id=299e239e&":
/*!*************************************************************************************!*\
  !*** ./resources/js/components/ExampleComponent.vue?vue&type=template&id=299e239e& ***!
  \*************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ExampleComponent_vue_vue_type_template_id_299e239e___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../node_modules/vue-loader/lib??vue-loader-options!./ExampleComponent.vue?vue&type=template&id=299e239e& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/components/ExampleComponent.vue?vue&type=template&id=299e239e&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ExampleComponent_vue_vue_type_template_id_299e239e___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_ExampleComponent_vue_vue_type_template_id_299e239e___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./resources/js/views/productos2.js":
/*!******************************************!*\
  !*** ./resources/js/views/productos2.js ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

Vue.component('example-component', __webpack_require__(/*! ../components/ExampleComponent.vue */ "./resources/js/components/ExampleComponent.vue")["default"]);
new Vue({
  el: '#app',
  data: {
    currentMarca: '',
    currentStatus: 1,
    marcaList: [],
    tipoproductoList: [],

    /* Producto (list/add/edito/delete) */
    searchProduct: '',
    productoList: [],
    productoDialog: false,
    producto: {
      status: true
    },
    saveProductoUrl: '',

    /* Producto Stock */
    productoStockDialog: false,
    currentIdProducto: '',
    currentIdProductoStock: 1,
    currentCBarra: '',
    productoStockList: [],

    /* Producto Imagen */
    productoImagenDialog: false,

    /* Import Producto List */
    importProductoListDialog: false,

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
  },
  mounted: function mounted() {
    this.getData();
  },
  methods: {
    /* ====================================================================== *
            GET DATA
     * ====================================================================== */
    getData: function getData() {
      var _this = this;

      this.block_ui();
      axios.post('productos/getData').then(function (response) {
        _this.marcaList = response.data['marcaList'];
        _this.tipoproductoList = response.data['tipoproductoList'];
      })["catch"](function (error) {
        _this.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this.unblock_ui();
      });
    },

    /* ====================================================================== *
            PRODUCTS (LIST, NEW, EDIT, DELETE)
     * ====================================================================== */
    getProductoList: function getProductoList() {
      var _this2 = this;

      if (this.currentMarca != '' && this.currentMarca != null) {
        this.block_ui();
        axios.post('productos/getProductoList', {
          'id_marca': this.currentMarca.id_marca,
          'status': this.currentStatus
        }).then(function (response) {
          _this2.productoList = response.data;
        })["catch"](function (error) {
          _this2.show_message('error', 'Oops! Algo salió mal');
        }).then(function () {
          _this2.unblock_ui();
        });
      }
    },
    newProducto: function newProducto() {
      var _this3 = this;

      this.$refs.productoForm.resetValidation();
      this.producto = {
        status: true,
        id_marca: this.currentMarca.id_marca
      };
      this.productoDialog = true;
      this.saveProductoUrl = 'productos/insertProducto';
      setTimeout(function () {
        $(_this3.$refs.productoNombre.$el).find('input').focus();
      }, 200);
    },
    editProducto: function editProducto(id_producto) {
      var _this4 = this;

      this.$refs.productoForm.resetValidation();
      this.saveProductoUrl = 'productos/updateProducto';
      this.block_ui();
      axios.post('productos/getProducto', {
        id_producto: id_producto
      }).then(function (response) {
        _this4.producto = response.data;
        _this4.productoDialog = true;
        setTimeout(function () {
          $(_this4.$refs.productoNombre.$el).find('input').focus();
        }, 200);
      })["catch"](function (error) {
        _this4.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this4.unblock_ui();
      });
    },
    saveProducto: function saveProducto() {
      var _this5 = this;

      if (this.$refs.productoForm.validate()) {
        this.block_ui();
        axios.post(this.saveProductoUrl, {
          'producto': this.producto
        }).then(function (response) {
          _this5.productoDialog = false;

          _this5.getProductoList();

          _this5.show_message('success', 'El producto fue guardado correctamente');
        })["catch"](function (error) {
          _this5.show_message('error', 'Oops! Algo salió mal');
        }).then(function () {
          _this5.unblock_ui();
        });
      }
    },
    deleteProducto: function deleteProducto(id_producto) {
      var _this6 = this;

      if (confirm("¿Estás seguro?")) {
        this.block_ui();
        axios.post('productos/deleteProducto', {
          id_producto: id_producto
        }).then(function (response) {
          _this6.getProductoList();

          _this6.show_message('success', 'El producto fue eliminado correctamente');
        })["catch"](function (error) {
          _this6.show_message('error', 'Oops! Algo salió mal');
        }).then(function () {
          _this6.unblock_ui();
        });
      }
    },

    /* ====================================================================== *
            STOCK OF A PRODUCT
     * ====================================================================== */
    productoStock: function productoStock(id_producto) {
      var _this7 = this;

      this.currentIdProducto = id_producto;
      this.currentCBarra = '';
      this.block_ui();
      axios.post('productos/getProductoStockList', {
        id_producto: id_producto
      }).then(function (response) {
        _this7.productoStockList = response.data;
        _this7.productoStockDialog = true;
        setTimeout(function () {
          $(_this7.$refs.currentCBarra.$el).find('input').focus();
        }, 200);
      })["catch"](function (error) {
        _this7.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this7.unblock_ui();
      });
    },
    addProductoStock: function addProductoStock() {
      this.productoStockList.push({
        id_producto_stock: this.currentIdProductoStock * -1,
        id_producto: this.currentIdProducto,
        cbarra: this.currentCBarra
      });
      this.currentIdProductoStock++;
      this.currentCBarra = '';
    },
    deleteProductoStock: function deleteProductoStock(id_producto_stock) {
      this.productoStockList = this.productoStockList.filter(function (obj) {
        return obj.id_producto_stock != id_producto_stock;
      });
    },
    saveProductoStockList: function saveProductoStockList(id_producto) {
      var _this8 = this;

      this.block_ui();
      axios.post('productos/saveProductoStockList', {
        'id_producto': this.currentIdProducto,
        'productoStockList': this.productoStockList
      }).then(function (response) {
        _this8.productoStockDialog = false;

        _this8.getProductoList();

        _this8.show_message('success', 'La existencia del producto fue guardada correctamente');
      })["catch"](function (error) {
        _this8.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this8.unblock_ui();
      });
    },

    /* ====================================================================== *
            IMAGE OF A PRODUCT
     * ====================================================================== */
    uploadProductoImagen: function uploadProductoImagen(id_producto) {
      this.currentIdProducto = id_producto;
      this.productoImagenDialog = true;
      /* Reset file input */

      this.$refs.imagen.type = 'text';
      this.$refs.imagen.type = 'file';
    },
    saveProductoImagen: function saveProductoImagen() {
      var _this9 = this;

      var formData = new FormData();
      formData.append('id_producto', this.currentIdProducto);
      formData.append('imagen', this.$refs.imagen.files[0]);
      this.block_ui();
      axios.post('productos/saveProductoImagen', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }).then(function (response) {
        _this9.productoImagenDialog = false;

        _this9.getProductoList();

        _this9.show_message('success', 'La imagen del producto fue guardada correctamente');
      })["catch"](function (error) {
        _this9.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this9.unblock_ui();
      });
    },

    /* ====================================================================== *
            IMPORT PRODUCTO LIST FROM EXCEL
     * ====================================================================== */
    importProductoList: function importProductoList() {
      this.importProductoListDialog = true;
      /* Reset file input */

      this.$refs.excel.type = 'text';
      this.$refs.excel.type = 'file';
    },
    saveProductolistFromExcel: function saveProductolistFromExcel() {
      var _this10 = this;

      if (!confirm('¿Estás seguro?')) {
        return;
      }

      var formData = new FormData();
      formData.append('id_marca', this.currentMarca.id_marca);
      formData.append('excel', this.$refs.excel.files[0]);
      this.block_ui();
      axios.post('productos/saveProductolistFromExcel', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }).then(function (response) {
        _this10.importProductoListDialog = false;

        _this10.getProductoList();

        _this10.show_message('success', 'Los productos fueron importados correctamente');
      })["catch"](function (error) {
        _this10.show_message('error', 'Oops! Algo salió mal');
      }).then(function () {
        _this10.unblock_ui();
      });
    }
  }
});

/***/ }),

/***/ 1:
/*!************************************************!*\
  !*** multi ./resources/js/views/productos2.js ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Applications/MAMP/htdocs/DEV/freelancer/diamante/resources/js/views/productos2.js */"./resources/js/views/productos2.js");


/***/ })

/******/ });