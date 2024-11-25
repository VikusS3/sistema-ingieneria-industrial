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
        Schema::table('mesa_de_ayuda', function (Blueprint $table) {
            $table->text('informacion_de_tecnico')->nullable()->after('atendido_por');
            $table->string('calificacion')->nullable()->after('informacion_de_tecnico');
            $table->enum('estado', ['abierto', 'cerrado'])->default('abierto')->after('calificacion');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('mesa_de_ayuda', function (Blueprint $table) {
            $table->dropColumn(['informacion_de_tecnico', 'calificacion', 'estado']);
        });
    }
};
