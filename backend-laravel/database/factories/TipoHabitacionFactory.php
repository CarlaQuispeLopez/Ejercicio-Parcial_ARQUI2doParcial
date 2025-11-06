<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class TipoHabitacionFactory extends Factory
{
    public function definition(): array
    {
        return [
            'nombre' => $this->faker->randomElement(['simple', 'doble', 'triple', 'matrimonio']),
            'descripcion' => $this->faker->sentence(10),
            'precio' => $this->faker->randomFloat(2, 50, 300)
        ];
    }
}