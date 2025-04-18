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
        Schema::create('alumnos_matriculados', function (Blueprint $table) {
            $table->id();
            $table->string('codigo_sm');
            $table->string('dni');
            $table->string('alumno');
            $table->string('programa');
            $table->string('curso');
            $table->string('course1')->nullable();
            $table->string('course2')->nullable();
            $table->string('course3')->nullable();
            $table->string('course4')->nullable();
            $table->string('fecha_solicitud')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('table_alumnos_matriculados');
    }
};
