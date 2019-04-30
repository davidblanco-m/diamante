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