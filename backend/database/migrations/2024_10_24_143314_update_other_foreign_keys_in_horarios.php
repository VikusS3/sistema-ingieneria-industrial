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
        Schema::table('horarios', function (Blueprint $table) {
            $table->dropForeign(['id_curso']);
            $table->foreign('id_curso')
                ->references('id_curso')
                ->on('cursos')
                ->onDelete('cascade')
                ->onUpdate('cascade');

            $table->dropForeign(['id_docente']);
            $table->foreign('id_docente')
                ->references('id_docente')
                ->on('docentes')
                ->onDelete('cascade')
                ->onUpdate('cascade');

            $table->dropForeign(['id_semestre']);
            $table->foreign('id_semestre')
                ->references('id_semestre')
                ->on('semestres')
                ->onDelete('cascade')
                ->onUpdate('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('horarios', function (Blueprint $table) {
            $table->dropForeign(['id_curso']);
            $table->foreign('id_curso')
                ->references('id_curso')
                ->on('cursos');

            $table->dropForeign(['id_docente']);
            $table->foreign('id_docente')
                ->references('id_docente')
                ->on('docentes');

            $table->dropForeign(['id_semestre']);
            $table->foreign('id_semestre')
                ->references('id_semestre')
                ->on('semestres');
        });
    }
};
