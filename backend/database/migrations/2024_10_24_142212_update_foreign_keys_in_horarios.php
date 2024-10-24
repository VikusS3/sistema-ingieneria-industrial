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
        Schema::table('horarios', function (Blueprint $table) {
            // Primero eliminamos la llave foránea existente (si la tienes configurada)
            $table->dropForeign(['id_aula']);

            // Luego volvemos a agregar la llave foránea con onDelete('cascade')
            $table->foreign('id_aula')
                ->references('id_aula')
                ->on('aulas')
                ->onDelete('cascade')
                ->onUpdate('cascade'); // Aquí aplicamos la eliminación en cascada
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('horarios', function (Blueprint $table) {
            // Volvemos a la configuración anterior si deshaces la migración
            $table->dropForeign(['aula_id']);
            $table->foreign('aula_id')
                ->references('id')
                ->on('aulas'); // Sin la opción de onDelete('cascade')

        });
    }
};
