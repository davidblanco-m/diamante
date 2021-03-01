<?php

namespace Database\Seeders;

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
            'name' 		=> 'Alejandra Bailey',
            'email' 	=> 'ale_bailey@hotmail.com',
            'username' 	=> 'bailey',
            'password' 	=> bcrypt('alejandra'),
            'role'      => 'ventas',
        ]);

        // David Blanco - admin - diamantin
    }
}
