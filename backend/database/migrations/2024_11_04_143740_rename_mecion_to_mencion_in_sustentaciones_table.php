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
        Schema::table('sustentaciones', function (Blueprint $table) {
            $table->renameColumn('mecion', 'mencion'); // Renombra el campo
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sustentaciones', function (Blueprint $table) {
            $table->renameColumn('mencion', 'mecion');
        });
    }
};
