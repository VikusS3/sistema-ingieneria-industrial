<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class HorarioActualizado
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * Create a new event instance.
     */

    public $horario;

    public function __construct($horario)
    {
        $this->horario = $horario;
    }

    /**
     * Get the channels the event should broadcast on.
     */
    public function broadcastOn()
    {
        return new Channel('horario');
    }

    public function broadcastWith()
    {
        return [
            'id_horario' => $this->horario->id,
            'hora_inicio' => $this->horario->hora_inicio,
            'hora_fin' => $this->horario->hora_fin,
            'dia' => $this->horario->dia,
        ];
    }
}
