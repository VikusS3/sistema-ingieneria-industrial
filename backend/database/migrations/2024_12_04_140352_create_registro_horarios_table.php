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
        Schema::create('registro_horarios', function (Blueprint $table) {
            $table->id('id_registro');
            $table->foreignId('id_horario')->constrained('horarios', 'id_horario');
            $table->string('estado');
            $table->timestamp('hora_entrada')->nullable();
            $table->timestamp('hora_salida')->nullable();
            $table->timestamp('fecha_registro')->useCurrent(); // Guardamos la fecha del registro
            $table->integer('semana'); // Guardamos la semana del registro
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('registro_horarios');
    }
};
