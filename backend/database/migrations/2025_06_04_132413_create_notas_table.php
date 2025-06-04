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
        Schema::create('notas', function (Blueprint $table) {
            $table->id();

            $table->string('cod_alumno');
            $table->unsignedBigInteger('id_horario');

            $table->decimal('nota1', 5, 2)->nullable();
            $table->decimal('nota2', 5, 2)->nullable();
            $table->decimal('nota3', 5, 2)->nullable();

            $table->decimal('promedio', 5, 2)->nullable();
            $table->string('promedio_letras')->nullable();

            $table->timestamps();

            $table->foreign('id_horario')->references('id_horario')->on('horarios')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notas');
    }
};
