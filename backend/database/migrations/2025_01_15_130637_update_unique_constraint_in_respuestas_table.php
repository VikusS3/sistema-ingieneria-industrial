<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('respuestas', function (Blueprint $table) {
            // Eliminar la restricción única existente en `correo_encuestado`
            $table->dropUnique(['correo_encuestado']);

            // Agregar una restricción única compuesta
            $table->unique(['formulario_id', 'correo_encuestado'], 'formulario_correo_unique');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('respuestas', function (Blueprint $table) {
            // Eliminar la restricción única compuesta
            $table->dropUnique('formulario_correo_unique');

            // Agregar la restricción única en `correo_encuestado`
            $table->unique('correo_encuestado');
        });
    }
};
