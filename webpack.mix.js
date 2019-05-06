const mix = require('laravel-mix');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel application. By default, we are compiling the Sass
 | file for the application as well as bundling up all the JS files.
 |
 */

mix
	.scripts('resources/js/app.js', 'public/js/app.js')
	.scripts('resources/js/views/login.js', 'public/js/login.js')
	.scripts('resources/js/views/index.js', 'public/js/index.js')
	.scripts('resources/js/views/marcas.js', 'public/js/marcas.js')
	.scripts('resources/js/views/tiposproductos.js', 'public/js/tiposproductos.js')
	.scripts('resources/js/views/productos.js', 'public/js/productos.js')
	.scripts('resources/js/views/ventas.js', 'public/js/ventas.js')
   	.styles('resources/css/app.css', 'public/css/app.css');
