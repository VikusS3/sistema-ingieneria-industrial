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
        Schema::create('asistencias', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('id_horario');
            $table->string('cod_alumno');
            $table->unsignedTinyInteger('semana'); // 1 - 16
            $table->boolean('asistio');
            $table->string('observacion')->nullable();
            $table->timestamps();

            $table->foreign('id_horario')->references('id_horario')->on('horarios')->onDelete('cascade');
            $table->unique(['id_horario', 'cod_alumno', 'semana']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('asistencias');
    }
};
