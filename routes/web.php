<?php

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

/* LOGIN ROUTES */

Auth::routes(['register' => false, 'reset' => false, 'confirm' => false, 'verify' => false]);

/* INDEX ROUTES */

Route::get('/', 'IndexController@index');

/* USUARIOS ROUTES */

Route::get('usuarios', 'UsuariosController@usuarios')->name('usuarios');
Route::post('usuarios/getList', 'UsuariosController@getList');
Route::post('usuarios/insert', 'UsuariosController@insert');
Route::post('usuarios/get', 'UsuariosController@get');
Route::post('usuarios/update', 'UsuariosController@update');
Route::post('usuarios/delete', 'UsuariosController@delete');

/* MARCAS ROUTES */

Route::get('marcas', 'MarcasController@marcas')->name('marcas');
Route::post('marcas/getMarcaList', 'MarcasController@getMarcaList');
Route::post('marcas/insertMarca', 'MarcasController@insertMarca');
Route::post('marcas/getMarca', 'MarcasController@getMarca');
Route::post('marcas/updateMarca', 'MarcasController@updateMarca');
Route::post('marcas/deleteMarca', 'MarcasController@deleteMarca');

Route::post('marcas/getMarcaDescuentoList', 'MarcasController@getMarcaDescuentoList');
Route::post('marcas/saveMarcaDescuentoList', 'MarcasController@saveMarcaDescuentoList');

/* PRODUCTOS ROUTES */

Route::get('productos', 'ProductosController@productos')->name('productos');
Route::post('productos/getData', 'ProductosController@getData');
Route::post('productos/getProductoList', 'ProductosController@getProductoList');
Route::post('productos/searchProducto', 'ProductosController@searchProducto');
Route::post('productos/insertProducto', 'ProductosController@insertProducto');
Route::post('productos/getProducto', 'ProductosController@getProducto');
Route::post('productos/updateProducto', 'ProductosController@updateProducto');
Route::post('productos/deleteProducto', 'ProductosController@deleteProducto');

Route::post('productos/getProductoStockList', 'ProductosController@getProductoStockList');
Route::post('productos/insertProductoStockList', 'ProductosController@insertProductoStockList');
Route::post('productos/deleteProductoStockList', 'ProductosController@deleteProductoStockList');

Route::post('productos/saveProductoImagen', 'ProductosController@saveProductoImagen');

Route::post('productos/saveProductolistFromExcel', 'ProductosController@saveProductolistFromExcel');

/* LOG PRODUCTOS */

Route::get('log_productos', 'LogProductosController@log_productos')->name('log_productos');
Route::post('log_productos/getLogStockList', 'LogProductosController@getLogStockList');
Route::post('log_productos/getMarcaList', 'LogProductosController@getMarcaList');

/* BAJAS */

Route::get('bajas', 'BajasController@bajas')->name('bajas');
Route::post('bajas/getProductoStock', 'BajasController@getProductoStock');
Route::post('bajas/baja', 'BajasController@baja');

/* APARTADOS */

Route::get('apartados', 'ApartadosController@apartados')->name('apartados');
Route::post('apartados/getData', 'ApartadosController@getData');
Route::post('apartados/insertApartado', 'ApartadosController@insertApartado');
Route::post('apartados/getApartado', 'ApartadosController@getApartado');
Route::post('apartados/updateApartado', 'ApartadosController@updateApartado');
Route::post('apartados/deleteApartado', 'ApartadosController@deleteApartado');

/* CORTE */

Route::get('corte', 'CorteController@corte')->name('corte');
Route::post('corte/getInitData', 'CorteController@getInitData');
Route::post('corte/getData', 'CorteController@getData');
Route::post('corte/insertCorte', 'CorteController@insertCorte');
Route::post('corte/cerrarCorte', 'CorteController@cerrarCorte');

/* VENTAS */

Route::get('ventas', 'VentasController@ventas')->name('ventas');
Route::post('ventas/getData', 'VentasController@getData');
Route::post('ventas/getCargo', 'VentasController@getCargo');
Route::post('ventas/saveVenta', 'VentasController@saveVenta');
Route::post('ventas/getLogCargoList', 'VentasController@getLogCargoList');

/* VENTAS DEL DIA */

Route::get('ventas_del_dia', 'VentasDelDiaController@ventas_del_dia')->name('ventas_del_dia');
Route::post('ventas_del_dia/getVentaAbonoList', 'VentasDelDiaController@getVentaAbonoList');
Route::post('ventas_del_dia/devolver', 'VentasDelDiaController@devolver');

/* COMPROBANTES (WHATSAPP) */

Route::get('comprobantes', 'ComprobantesController@comprobantes')->name('comprobantes');
Route::post('comprobantes/getComprobante', 'ComprobantesController@getComprobante');
Route::post('comprobantes/registrarEnvio', 'ComprobantesController@registrarEnvio');
Route::post('comprobantes/getEnvioList', 'ComprobantesController@getEnvioList');

/* REPORTE VENTAS */

Route::get('reporte_ventas', 'ReporteVentasController@reporte_ventas')->name('reporte_ventas');
Route::post('reporte_ventas/getVenta', 'ReporteVentasController@getVenta');
Route::post('reporte_ventas/getVentaMarca', 'ReporteVentasController@getVentaMarca');
Route::post('reporte_ventas/getVentaMarcaDetalle', 'ReporteVentasController@getVentaMarcaDetalle');

/* PAGOS */

Route::get('pagos_y_mensualidad', 'PagosYMensualidadController@pagos_y_mensualidad')->name('pagos_y_mensualidad');
Route::post('pagos_y_mensualidad/getData', 'PagosYMensualidadController@getData');
Route::post('pagos_y_mensualidad/getMarcaResumen', 'PagosYMensualidadController@getMarcaResumen');
Route::post('pagos_y_mensualidad/getPagoMarca', 'PagosYMensualidadController@getPagoMarca');
Route::post('pagos_y_mensualidad/getVenta', 'PagosYMensualidadController@getVenta');
Route::post('pagos_y_mensualidad/getPagoList', 'PagosYMensualidadController@getPagoList');
Route::post('pagos_y_mensualidad/deletePago', 'PagosYMensualidadController@deletePago');
Route::post('pagos_y_mensualidad/insertPago', 'PagosYMensualidadController@insertPago');
Route::post('pagos_y_mensualidad/pagar', 'PagosYMensualidadController@pagar');
Route::post('pagos_y_mensualidad/getMensualidad', 'PagosYMensualidadController@getMensualidad');
Route::post('pagos_y_mensualidad/pagarMensualidad', 'PagosYMensualidadController@pagarMensualidad');
Route::post('pagos_y_mensualidad/getMembresia', 'PagosYMensualidadController@getMembresia');
Route::post('pagos_y_mensualidad/pagarMembresia', 'PagosYMensualidadController@pagarMembresia');

/* REPORTE MARCAS */

Route::get('reporte_marcas', 'ReporteMarcasController@reporte_marcas')->name('reporte_marcas');
Route::post('reporte_marcas/getMarcaList', 'ReporteMarcasController@getMarcaList');

/* ACTIVIDADES */

Route::get('actividades', 'ActividadesController@actividades')->name('actividades');
Route::post('actividades/getInitData', 'ActividadesController@getInitData');
Route::post('actividades/getData', 'ActividadesController@getData');
Route::post('actividades/insertActividad', 'ActividadesController@insertActividad');
Route::post('actividades/getActividad', 'ActividadesController@getActividad');
Route::post('actividades/updateActividad', 'ActividadesController@updateActividad');
Route::post('actividades/deleteActividad', 'ActividadesController@deleteActividad');
