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
            $table->dropUnique(['correo']); // Remueve el campo unique de la columna correo
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('mesa_de_ayuda', function (Blueprint $table) {
            //
        });
    }
};
