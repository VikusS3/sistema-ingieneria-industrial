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
        Schema::create('alumnos_mat', function (Blueprint $table) {
            $table->id();
            $table->integer('cod_alumno')->nullable();
            $table->string('ape_paterno', 100)->nullable();
            $table->string('ape_materno', 100)->nullable();
            $table->string('nom_alumno', 200)->nullable();
            $table->integer('anio_ingreso')->nullable();
            $table->string('cod_semestre', 10)->nullable();
            $table->string('cod_plan', 20)->nullable();
            $table->integer('cod_especialidad')->nullable();
            $table->string('cod_asignatura', 20)->nullable();
            $table->integer('cod_seccion')->nullable();
            $table->integer('num_ciclo_ano_asig')->nullable();
            $table->string('cod_grupo', 20)->nullable();
            $table->string('cod_aula', 20)->nullable();
            $table->string('cod_maestria', 20)->nullable();
            $table->string('des_asignatura', 255)->nullable();
            $table->integer('num_creditaje')->nullable();
            $table->string('mod_user', 100)->nullable();
            $table->string('mod_fecha')->nullable();
            $table->integer('rep_plan_actual')->nullable();
            $table->string('sede_alumno', 100)->nullable();
            $table->string('rep_x_equiv', 100)->nullable();
            $table->string('coe_alumno', 100)->nullable();
            $table->string('count', 100)->nullable();
            $table->timestamps();

            $table->unique(['cod_alumno', 'cod_maestria', 'cod_asignatura', 'cod_semestre'], 'unique_matricula');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('alumnos_mat');
    }
};
