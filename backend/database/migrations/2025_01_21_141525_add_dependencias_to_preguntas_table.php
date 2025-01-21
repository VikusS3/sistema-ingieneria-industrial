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
        Schema::table('preguntas', function (Blueprint $table) {
            $table->unsignedBigInteger('pregunta_padre_id')->nullable()->after('formulario_id');
            $table->json('condiciones_visibilidad')->nullable()->after('pregunta_padre_id');

            $table->foreign('pregunta_padre_id')->references('id')->on('preguntas')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('preguntas', function (Blueprint $table) {
            $table->dropForeign(['pregunta_padre_id']);
            $table->dropColumn(['pregunta_padre_id', 'condiciones_visibilidad']);
        });
    }
};
