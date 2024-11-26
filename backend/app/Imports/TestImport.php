<?php

namespace App\Imports;

use App\Models\TestModel;
use Maatwebsite\Excel\Concerns\ToModel;

class TestImport implements ToModel
{
    /**
     * @param array $row
     *
     * @return \Illuminate\Database\Eloquent\Model|null
     */
    public function model(array $row)
    {
        return new TestModel([
            'campo1' => $row[0],
            'campo2' => $row[1],
        ]);
    }
}
