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
        Schema::create('alumnos_inscritos', function (Blueprint $table) {
            $table->id();
            $table->string('programa')->nullable();
            $table->integer('codigo_postulante')->nullable();
            $table->string('apellido_paterno')->nullable();
            $table->string('apellido_materno')->nullable();
            $table->string('nombres')->nullable();
            $table->integer('nro_documento')->nullable();
            $table->integer('nro_secuencia')->nullable();
            $table->integer('telefono_fijo')->nullable();
            $table->integer('telefono_celular')->nullable();
            $table->string('correo_electronico')->nullable();
            $table->string('fecha_nacimiento')->nullable();
            $table->string('pais')->nullable();
            $table->string('sexo')->nullable();
            $table->string('estado_civil')->nullable();
            $table->string('domicilio')->nullable();
            $table->string('bachiller')->nullable();
            $table->string('universidad_bachiller')->nullable();
            $table->string('año_bachiller')->nullable();
            $table->string('magister')->nullable();
            $table->string('universidad_magister')->nullable();
            $table->string('año_magister')->nullable();
            $table->string('centro_laboral')->nullable();
            $table->string('cargo_actual')->nullable();
            $table->string('año_cargo')->nullable();
            $table->string('fecha_hora_inscripcion')->nullable();
            $table->string('ap_casada')->nullable();
            $table->string('discapacidad')->nullable();
            $table->string('tipo_discapacidad')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('alumnos_inscritos');
    }
};
