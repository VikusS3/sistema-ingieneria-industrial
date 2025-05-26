<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Spatie\Backup\Tasks\Backup\BackupJobFactory;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Artisan;

class BackupController extends Controller
{
    public function generate()
    {
        Artisan::call('backup:run');
        $output = Artisan::output(); // Captura lo que imprime el comando

        return response()->json([
            'success' => true,
            'message' => 'Backup ejecutado correctamente.',
            'output' => $output, // Devuelve la salida del comando
        ]);
    }


    public function download($filename)
    {
        $path = Storage::disk('local')->path("Laravel/{$filename}");

        if (!file_exists($path)) {
            return response()->json(['error' => 'Archivo no encontrado.'], 404);
        }

        return response()->download($path);
    }


    public function list()
    {
        $files = collect(Storage::disk('local')->files('Laravel'))
            ->filter(fn($file) => str_ends_with($file, '.zip'))
            ->map(fn($file) => [
                'name' => basename($file),
                'url' => route('api.backup.download', ['filename' => basename($file)]),
            ]);

        return response()->json($files);
    }
}
