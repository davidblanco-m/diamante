<?php

use Illuminate\Database\Seeder;

class UsersTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('users')->insert([
            'name' 		=> 'David Blanco Maya',
            'email' 	=> 'davidblanco1012@gmail.com',
            'username' 	=> 'admin',
            'password' 	=> bcrypt('123'),
        ]);
    }
}
