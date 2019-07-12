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

Auth::routes();

/* INDEX ROUTES */

Route::get('/', 'IndexController@index');

/* MARCAS ROUTES */

Route::get('marcas', 'MarcasController@marcas')->name('marcas');
Route::post('marcas/getMarcaList', 'MarcasController@getMarcaList');
Route::post('marcas/insertMarca', 'MarcasController@insertMarca');
Route::post('marcas/getMarca', 'MarcasController@getMarca');
Route::post('marcas/updateMarca', 'MarcasController@updateMarca');
Route::post('marcas/deleteMarca', 'MarcasController@deleteMarca');

Route::post('marcas/getMarcaDescuentoList', 'MarcasController@getMarcaDescuentoList');
Route::post('marcas/saveMarcaDescuentoList', 'MarcasController@saveMarcaDescuentoList');

/* TIPOS DE PRODUCTOS */
/*
Route::get('tiposproductos', 'TiposproductosController@tiposproductos')->name('tiposproductos');
Route::post('tiposproductos/getTipoproductoList', 'TiposproductosController@getTipoproductoList');
Route::post('tiposproductos/insertTipoproducto', 'TiposproductosController@insertTipoproducto');
Route::post('tiposproductos/getTipoproducto', 'TiposproductosController@getTipoproducto');
Route::post('tiposproductos/updateTipoproducto', 'TiposproductosController@updateTipoproducto');
Route::post('tiposproductos/deleteTipoproducto', 'TiposproductosController@deleteTipoproducto');
*/
/* PRODUCTOS ROUTES */

Route::get('productos', 'ProductosController@productos')->name('productos');
Route::post('productos/getData', 'ProductosController@getData');
Route::post('productos/getProductoList', 'ProductosController@getProductoList');
Route::post('productos/insertProducto', 'ProductosController@insertProducto');
Route::post('productos/getProducto', 'ProductosController@getProducto');
Route::post('productos/updateProducto', 'ProductosController@updateProducto');
Route::post('productos/deleteProducto', 'ProductosController@deleteProducto');

Route::post('productos/getProductoStockList', 'ProductosController@getProductoStockList');
Route::post('productos/insertProductoStockList', 'ProductosController@insertProductoStockList');
Route::post('productos/deleteProductoStockList', 'ProductosController@deleteProductoStockList');

Route::post('productos/saveProductoImagen', 'ProductosController@saveProductoImagen');

Route::post('productos/saveProductolistFromExcel', 'ProductosController@saveProductolistFromExcel');

/* CORTE */

Route::get('corte', 'CorteController@corte')->name('corte');
Route::post('corte/getData', 'CorteController@getData');
Route::post('corte/insertCorte', 'CorteController@insertCorte');
Route::post('corte/cerrarCorte', 'CorteController@cerrarCorte');

/* VENTAS */

Route::get('ventas', 'VentasController@ventas')->name('ventas');
Route::post('ventas/getCorte', 'VentasController@getCorte');
Route::post('ventas/getProductoStock', 'VentasController@getProductoStock');
Route::post('ventas/saveVenta', 'VentasController@saveVenta');

/* REPORTE VENTAS */

Route::get('reporte_ventas', 'ReporteVentasController@reporte_ventas')->name('reporte_ventas');
Route::post('reporte_ventas/getVentaPorMarca', 'ReporteVentasController@getVentaPorMarca');
Route::post('reporte_ventas/getVentaMarca', 'ReporteVentasController@getVentaMarca');
Route::post('reporte_ventas/getVentaMarcaDetalle', 'ReporteVentasController@getVentaMarcaDetalle');
