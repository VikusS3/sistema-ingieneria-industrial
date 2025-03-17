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
        Schema::create('actividades', function (Blueprint $table) {
            $table->id();
            $table->string('nombre_empleado');
            $table->text('descripcion');
            $table->date('fecha_actividad');
            $table->string('evidencia_pdf')->nullable();
            $table->string('evidencia_imagen')->nullable();
            $table->string('evidencia_enlace')->nullable();
            $table->enum('tipo_actividad', ['Entrega de documento', 'Atención al público', 'Gestión administrativa', 'Otro']);
            $table->enum('estado', ['pendiente', 'completada', 'observada'])->default('pendiente');
            $table->string('responsable_supervision')->nullable();
            $table->text('observaciones')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('actividades');
    }
};
