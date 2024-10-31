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
        Schema::create('sustentaciones', function (Blueprint $table) {
            $table->id('id_sustentacion');
            $table->string('nombre_sustentador');
            $table->string('grado_sustentar');
            $table->string('nombre_tesis');
            $table->foreignId('jurado_presidente')->constrained('docentes', 'id_docente')->onDelete('cascade');
            $table->foreignId('jurado_examinador_1')->constrained('docentes', 'id_docente')->onDelete('cascade');
            $table->foreignId('jurado_examinador_2')->constrained('docentes', 'id_docente')->onDelete('cascade');
            $table->foreignId('asesor')->constrained('docentes', 'id_docente')->onDelete('cascade');
            $table->date('dia');
            $table->time('hora');
            $table->string('lugar');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sustentaciones');
    }
};
