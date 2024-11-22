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
        Schema::create('mesa_de_ayuda', function (Blueprint $table) {
            $table->id('id_mesa_de_ayuda');
            $table->string('nombres_apellidos'); // Nombre completo del solicitante
            $table->string('correo')->unique(); // Correo electrónico
            $table->string('numero_celular'); // Número de celular
            $table->string('codigo')->unique(); // Código único para la solicitud
            $table->string('tipo_usuario'); // Especifica si es 'docente' o 'alumno'
            $table->string('tema'); // Tema de la solicitud
            $table->text('descripcion'); // Descripción de la solicitud
            $table->enum('prioridad', ['alta', 'media', 'baja'])->default('media'); // Nivel de prioridad
            $table->timestamp('fecha_hora_registro')->useCurrent(); // Fecha y hora de registro (automático)
            $table->timestamp('fecha_hora_atencion')->nullable(); // Fecha y hora de atención
            $table->string('atendido_por')->nullable(); // Nombre de quien atendió la solicitud
            $table->timestamps(); // Incluye created_at y updated_at
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('mesa_de_ayuda');
    }
};
