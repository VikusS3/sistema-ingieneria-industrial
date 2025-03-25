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
        Schema::table('seguimiento_docente', function (Blueprint $table) {
            $table->dropColumn(['numero_clase', 'asistencia', 'material_subido', 'clase_grabada', 'observaciones']);
            $table->json('clases')->nullable()->after('id_curso');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('seguimiento_docente', function (Blueprint $table) {
            $table->integer('numero_clase')->after('id_curso');
            $table->boolean('asistencia')->default(false);
            $table->boolean('material_subido')->default(false);
            $table->boolean('clase_grabada')->default(false);
            $table->text('observaciones')->nullable();
            $table->dropColumn('clases');
        });
    }
};
