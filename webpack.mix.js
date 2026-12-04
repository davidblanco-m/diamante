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

	.js('resources/js/usuarios/usuarios.js', 'public/js/')
	.js('resources/js/marcas/marcas.js', 'public/js/')
	.js('resources/js/productos/productos.js', 'public/js/')
	.js('resources/js/log_productos/log_productos.js', 'public/js/')
	.js('resources/js/apartados/apartados.js', 'public/js/')
	.js('resources/js/corte/corte.js', 'public/js/')
	.js('resources/js/ventas/ventas.js', 'public/js/')
	.js('resources/js/ventas_del_dia/ventas_del_dia.js', 'public/js/')
	.js('resources/js/bajas/bajas.js', 'public/js/')
	.js('resources/js/reporte_ventas/reporte_ventas.js', 'public/js/')
	.js('resources/js/pagos_y_mensualidad/pagos_y_mensualidad.js', 'public/js/')
	.js('resources/js/reporte_marcas/reporte_marcas.js', 'public/js/')
	.js('resources/js/actividades/actividades.js', 'public/js/')
	.js('resources/js/comprobantes/comprobantes.js', 'public/js/')
	
   	.styles('resources/css/app.css', 'public/css/app.css');
