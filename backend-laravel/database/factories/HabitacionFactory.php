<?php

namespace Database\Factories;

use App\Models\TipoHabitacion;
use Illuminate\Database\Eloquent\Factories\Factory;

class HabitacionFactory extends Factory
{
    public function definition(): array
    {
        return [
            'numero_habitacion' => $this->faker->unique()->numerify('H-###'),
            'tipo_habitacion_id' => TipoHabitacion::factory(),
            'precio_por_noche' => $this->faker->randomFloat(2, 50, 300),
            'estado' => $this->faker->randomElement(['disponible', 'ocupada', 'en_mantenimiento']),
            'descripcion' => $this->faker->sentence(15)
        ];
    }
}