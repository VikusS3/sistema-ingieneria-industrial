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
        Schema::table('registro_horarios', function (Blueprint $table) {
            // Eliminar la clave foránea existente
            $table->dropForeign(['id_horario']);

            // Agregar nuevamente la clave foránea con cascade
            $table->foreign('id_horario')
                ->references('id_horario')->on('horarios')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('registro_horarios', function (Blueprint $table) {
            // Eliminar la clave foránea con cascade
            $table->dropForeign(['id_horario']);

            // Restaurar la clave foránea sin cascade
            $table->foreign('id_horario')
                ->references('id_horario')->on('horarios');
        });
    }
};
