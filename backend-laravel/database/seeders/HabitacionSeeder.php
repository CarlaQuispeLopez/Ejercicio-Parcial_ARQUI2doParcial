<?php

namespace Database\Seeders;

use App\Models\Habitacion;
use App\Models\TipoHabitacion;
use Illuminate\Database\Seeder;

class HabitacionSeeder extends Seeder
{
    public function run(): void
    {
        $tipoSimple = TipoHabitacion::where('nombre', 'simple')->first();
        $tipoDoble = TipoHabitacion::where('nombre', 'doble')->first();
        $tipoTriple = TipoHabitacion::where('nombre', 'triple')->first();
        $tipoMatrimonio = TipoHabitacion::where('nombre', 'matrimonio')->first();

        for ($i = 1; $i <= 10; $i++) {
            Habitacion::create([
                'numero_habitacion' => 'S-' . str_pad($i, 3, '0', STR_PAD_LEFT),
                'tipo_habitacion_id' => $tipoSimple->id,
                'precio_por_noche' => 50.00,
                'estado' => 'disponible',
                'descripcion' => 'Habitacion simple numero ' . $i
            ]);
        }

        for ($i = 1; $i <= 5; $i++) {
            Habitacion::create([
                'numero_habitacion' => 'D-' . str_pad($i, 3, '0', STR_PAD_LEFT),
                'tipo_habitacion_id' => $tipoDoble->id,
                'precio_por_noche' => 80.00,
                'estado' => 'disponible',
                'descripcion' => 'Habitacion doble numero ' . $i
            ]);
        }

        for ($i = 1; $i <= 5; $i++) {
            Habitacion::create([
                'numero_habitacion' => 'T-' . str_pad($i, 3, '0', STR_PAD_LEFT),
                'tipo_habitacion_id' => $tipoTriple->id,
                'precio_por_noche' => 120.00,
                'estado' => 'disponible',
                'descripcion' => 'Habitacion triple numero ' . $i
            ]);
        }

        for ($i = 1; $i <= 8; $i++) {
            Habitacion::create([
                'numero_habitacion' => 'M-' . str_pad($i, 3, '0', STR_PAD_LEFT),
                'tipo_habitacion_id' => $tipoMatrimonio->id,
                'precio_por_noche' => 100.00,
                'estado' => 'disponible',
                'descripcion' => 'Habitacion matrimonial numero ' . $i
            ]);
        }
    }
}