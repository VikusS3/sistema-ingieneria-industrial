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
        Schema::create('alumnos_excel', function (Blueprint $table) {
            $table->id();
            $table->string('cod_alumno', 20);
            $table->string('ape_paterno', 100);
            $table->string('ape_materno', 100);
            $table->string('nom_alumno', 150);
            $table->string('cod_plan', 50);
            $table->string('cod_especialidad', 50);
            $table->string('ppd_hist', 50)->nullable();
            $table->year('anio_ingreso');
            $table->string('cod_sem_ult_mat', 50)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('alumnos_excel');
    }
};
