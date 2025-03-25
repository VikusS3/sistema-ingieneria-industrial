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
        Schema::create('seguimiento_docente', function (Blueprint $table) {
            $table->id('id_seguimiento');
            $table->foreignId('id_docente')->constrained('docentes', 'id_docente')->onDelete('cascade');
            $table->foreignId('id_curso')->constrained('cursos', 'id_curso')->onDelete('cascade');
            $table->integer('numero_clase'); // Clase 1 a 16
            $table->boolean('asistencia')->default(false);
            $table->boolean('material_subido')->default(false);
            $table->boolean('clase_grabada')->default(false);
            $table->text('observaciones')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('seguimiento_docente');
    }
};
