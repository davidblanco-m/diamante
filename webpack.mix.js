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
	.js('resources/js/bootstrap.js', 'public/js/')
	.js('resources/js/login/login.js', 'public/js/')
	.js('resources/js/index/index.js', 'public/js/')

	.js('resources/js/marcas/marcas.js', 'public/js/')
	.js('resources/js/tiposproductos/tiposproductos.js', 'public/js/')
	.js('resources/js/productos/productos.js', 'public/js/')
	.js('resources/js/cajas/cajas.js', 'public/js/')
	.js('resources/js/corte/corte.js', 'public/js/')
	.js('resources/js/ventas/ventas.js', 'public/js/')
	.js('resources/js/reporte_ventas/reporte_ventas.js', 'public/js/')
	
	//.scripts('resources/js/app.js', 'public/js/app.js')
	//.scripts('resources/js/views/login.js', 'public/js/login.js')
	//.scripts('resources/js/views/index.js', 'public/js/index.js')
	//.scripts('resources/js/views/marcas.js', 'public/js/marcas.js')
	//.scripts('resources/js/views/tiposproductos.js', 'public/js/tiposproductos.js')
	//.scripts('resources/js/views/productos.js', 'public/js/productos.js')
	//.scripts('resources/js/views/cajas.js', 'public/js/cajas.js')
	//.scripts('resources/js/views/corte.js', 'public/js/corte.js')
	//.scripts('resources/js/views/ventas.js', 'public/js/ventas.js')
   	.styles('resources/css/app.css', 'public/css/app.css');
