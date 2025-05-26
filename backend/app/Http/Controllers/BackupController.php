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

        return response()->json([
            'success' => true,
            'message' => 'Backup ejecutado correctamente.',
        ]);
    }

    public function list()
    {
        $files = collect(Storage::disk('local')->files('Laravel'))
            ->filter(fn($file) => str_ends_with($file, '.zip'))
            ->map(fn($file) => [
                'name' => basename($file),
                'url' => Storage::disk('local')->path($file),
            ]);

        return response()->json($files);
    }
}
