<?php

namespace Database\Seeders;

use App\Models\Usuario;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UsuarioSeeder extends Seeder
{
    public function run(): void
    {
        Usuario::create([
            'nombre' => 'Administrador del Sistema',
            'email' => 'admin@hotel.com',
            'password' => Hash::make('admin123'),
            'telefono' => '12345678',
            'direccion' => 'Oficina Central',
            'tipo_usuario' => 'administrador'
        ]);
    }
}