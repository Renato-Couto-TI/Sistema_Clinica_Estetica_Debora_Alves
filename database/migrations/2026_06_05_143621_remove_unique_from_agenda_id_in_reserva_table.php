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
        Schema::table('reserva', function (Blueprint $table) {
            $table->dropForeign(['agenda_id']);
            $table->dropUnique(['agenda_id']);
            $table->foreign('agenda_id')->references('id')->on('agenda');
        });
    }

    public function down(): void
    {
        Schema::table('reserva', function (Blueprint $table) {
            $table->dropForeign(['agenda_id']);
            $table->unique('agenda_id');
        });
    }
};
