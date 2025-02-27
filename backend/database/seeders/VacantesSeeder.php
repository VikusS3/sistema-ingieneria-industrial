<?php

namespace Database\Seeders;

use App\Models\Vacante;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class VacantesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $vacantes = [
            ['programa' => 'Maestría en Ingeniería Industrial', 'vacantes_disponibles' => 35],
            ['programa' => 'Maestría en Dirección de Empresas', 'vacantes_disponibles' => 25],
            ['programa' => 'Maestría en Project Management', 'vacantes_disponibles' => 50],
            ['programa' => 'Maestría en Supply Chain Management', 'vacantes_disponibles' => 70],
            ['programa' => 'Maestría en Prevención de Riesgos Laborales y Ambientales', 'vacantes_disponibles' => 70],
            ['programa' => 'Doctorado en Ingeniería Industrial', 'vacantes_disponibles' => 15],
            ['programa' => 'Doctorado en Gerencia de Empresas', 'vacantes_disponibles' => 15],
        ];

        foreach ($vacantes as $vacante) {
            Vacante::updateOrCreate(['programa' => $vacante['programa']], $vacante);
        }
    }
}
