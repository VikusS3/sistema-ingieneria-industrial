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
        Schema::create('silabus', function (Blueprint $table) {
            $table->id('id_silabus');
            $table->foreignId('id_docente')->constrained('docentes', 'id_docente');
            $table->foreignId('id_semestre')->constrained('semestres', 'id_semestre');
            $table->foreignId('id_programa')->constrained('programas', 'id_programa');
            $table->foreignId('id_curso')->constrained('cursos', 'id_curso');
            $table->string('pdf_path');
            $table->boolean('entregado')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('silabus');
    }
};
