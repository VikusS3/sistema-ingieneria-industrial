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
        Schema::create('encuestas', function (Blueprint $table) {
            $table->id();
            $table->string('marca_temporal')->nullable();
            $table->string('programa')->nullable();
            $table->string('ciclo')->nullable();
            $table->string('curso_docente')->nullable();

            // Evaluación docente
            $table->unsignedTinyInteger('motivacion')->nullable();
            $table->unsignedTinyInteger('claridad')->nullable();
            $table->unsignedTinyInteger('metodos')->nullable();
            $table->unsignedTinyInteger('actitud')->nullable();

            // Evaluación curso
            $table->unsignedTinyInteger('objetivos')->nullable();
            $table->unsignedTinyInteger('material')->nullable();
            $table->unsignedTinyInteger('expectativas')->nullable();
            $table->unsignedTinyInteger('novedad')->nullable();

            // Evaluación unidad
            $table->unsignedTinyInteger('soporte')->nullable();
            $table->unsignedTinyInteger('comunicacion')->nullable();
            $table->unsignedTinyInteger('tramites')->nullable();
            $table->unsignedTinyInteger('respuesta')->nullable();

            // Comentario
            $table->text('sugerencia')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('encuestas');
    }
};
