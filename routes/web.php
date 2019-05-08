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

/* TIPOS DE PRODUCTOS */

Route::get('tiposproductos', 'TiposproductosController@tiposproductos')->name('tiposproductos');
Route::post('tiposproductos/getTipoproductoList', 'TiposproductosController@getTipoproductoList');
Route::post('tiposproductos/insertTipoproducto', 'TiposproductosController@insertTipoproducto');
Route::post('tiposproductos/getTipoproducto', 'TiposproductosController@getTipoproducto');
Route::post('tiposproductos/updateTipoproducto', 'TiposproductosController@updateTipoproducto');
Route::post('tiposproductos/deleteTipoproducto', 'TiposproductosController@deleteTipoproducto');

/* PRODUCTOS ROUTES */

Route::get('productos', 'ProductosController@productos')->name('productos');
Route::post('productos/getData', 'ProductosController@getData');
Route::post('productos/getProductoList', 'ProductosController@getProductoList');
Route::post('productos/insertProducto', 'ProductosController@insertProducto');
Route::post('productos/getProducto', 'ProductosController@getProducto');
Route::post('productos/updateProducto', 'ProductosController@updateProducto');
Route::post('productos/deleteProducto', 'ProductosController@deleteProducto');

Route::post('productos/getProductoStockList', 'ProductosController@getProductoStockList');
Route::post('productos/saveProductoStockList', 'ProductosController@saveProductoStockList');

Route::post('productos/saveProductoImagen', 'ProductosController@saveProductoImagen');

Route::post('productos/saveProductolistFromExcel', 'ProductosController@saveProductolistFromExcel');

/* CAJAS */

Route::get('cajas', 'CajasController@cajas')->name('cajas');
Route::post('cajas/getCajaList', 'CajasController@getCajaList');
Route::post('cajas/insertCaja', 'CajasController@insertCaja');
Route::post('cajas/getCaja', 'CajasController@getCaja');
Route::post('cajas/updateCaja', 'CajasController@updateCaja');
Route::post('cajas/deleteCaja', 'CajasController@deleteCaja');

/* CORTE */

Route::get('corte', 'CorteController@corte')->name('corte');
Route::post('corte/getData', 'CorteController@getData');
Route::post('corte/getCajaList', 'CorteController@getCajaList');
Route::post('corte/insertCorte', 'CorteController@insertCorte');
Route::post('corte/cerrarCorte', 'CorteController@cerrarCorte');

/* VENTAS */

Route::get('ventas', 'VentasController@ventas')->name('ventas');
Route::post('ventas/getCorte', 'VentasController@getCorte');
Route::post('ventas/getProductoStock', 'VentasController@getProductoStock');
Route::post('ventas/saveVenta', 'VentasController@saveVenta');