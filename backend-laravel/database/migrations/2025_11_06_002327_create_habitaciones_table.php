<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('habitaciones', function (Blueprint $table) {
            $table->id();
            $table->string('numero_habitacion', 10)->unique();
            $table->foreignId('tipo_habitacion_id')->constrained('tipos_habitaciones')->onDelete('cascade');
            $table->decimal('precio_por_noche', 10, 2);
            $table->enum('estado', ['disponible', 'ocupada', 'en_mantenimiento'])->default('disponible');
            $table->text('descripcion')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('habitaciones');
    }
};