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
        Schema::create('horarios', function (Blueprint $table) {
            $table->id('id_horario');
            $table->time('hora_inicio');
            $table->time('hora_fin');
            $table->enum('dia', ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo']);
            $table->foreignId('id_aula')->constrained('aulas', 'id_aula');
            $table->foreignId('id_curso')->constrained('cursos', 'id_curso');
            $table->foreignId('id_docente')->constrained('docentes', 'id_docente');
            $table->foreignId('id_semestre')->constrained('semestres', 'id_semestre');
            $table->enum('estado', ['pendiente', 'en_curso', 'finalizado'])->default('pendiente');
            $table->enum('modalidad', ['presencial', 'virtual'])->default('presencial');
            $table->unique(['hora_inicio', 'hora_fin', 'dia', 'id_aula', 'id_semestre']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('horarios');
    }
};
