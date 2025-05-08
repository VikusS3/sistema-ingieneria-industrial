<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('horarios', function (Blueprint $table) {
            // Hacer nullable el campo id_aula
            $table->foreignId('id_aula')
                ->nullable()
                ->change();

            // Eliminar el índice unique actual
            $table->dropUnique(['hora_inicio', 'hora_fin', 'dia', 'id_aula', 'id_semestre']);
        });
    }

    public function down(): void
    {
        Schema::table('horarios', function (Blueprint $table) {
            // Revertir a NOT NULL si fuera necesario (ojo con datos existentes)
            $table->foreignId('id_aula')
                ->nullable(false)
                ->change();

            // Restaurar el índice unique
            $table->unique(['hora_inicio', 'hora_fin', 'dia', 'id_aula', 'id_semestre']);
        });
    }
};
