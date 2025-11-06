<?php

namespace Database\Seeders;

use App\Models\TipoHabitacion;
use Illuminate\Database\Seeder;

class TipoHabitacionSeeder extends Seeder
{
    public function run(): void
    {
        $tipos = [
            [
                'nombre' => 'simple',
                'descripcion' => 'Habitacion individual con una cama simple',
                'precio' => 50.00
            ],
            [
                'nombre' => 'doble',
                'descripcion' => 'Habitacion con dos camas individuales',
                'precio' => 80.00
            ],
            [
                'nombre' => 'triple',
                'descripcion' => 'Habitacion con tres camas individuales',
                'precio' => 120.00
            ],
            [
                'nombre' => 'matrimonio',
                'descripcion' => 'Habitacion con cama matrimonial',
                'precio' => 100.00
            ]
        ];

        foreach ($tipos as $tipo) {
            TipoHabitacion::create($tipo);
        }
    }
}