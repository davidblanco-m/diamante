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
            'name' 		=> 'Alejandra Bailey',
            'email' 	=> 'ale_bailey@hotmail.com',
            'username' 	=> 'bailey',
            'password' 	=> bcrypt('alejandra'),
            'role'      => 'cajero',
        ]);

        // David Blanco - admin - diamantin
    }
}
