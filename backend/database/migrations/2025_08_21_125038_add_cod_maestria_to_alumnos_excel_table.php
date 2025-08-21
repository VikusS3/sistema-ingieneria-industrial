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
        Schema::table('alumnos_excel', function (Blueprint $table) {
            $table->string('cod_maestria', 50)->nullable()->after('cod_sem_ult_mat');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('alumnos_excel', function (Blueprint $table) {
            $table->dropColumn('cod_maestria');
        });
    }
};
