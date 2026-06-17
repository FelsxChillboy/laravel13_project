<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('news', function (Blueprint $table) {
            $table->index('created_at', 'idx_news_created_at');
            $table->index('published_at', 'idx_news_published_at');
        });

        Schema::table('contacts', function (Blueprint $table) {
            $table->index('is_read', 'idx_contacts_is_read');
        });

        Schema::table('galleries', function (Blueprint $table) {
            $table->index('created_at', 'idx_galleries_created_at');
        });
    }

    public function down(): void
    {
        Schema::table('news', function (Blueprint $table) {
            $table->dropIndex('idx_news_created_at');
            $table->dropIndex('idx_news_published_at');
        });

        Schema::table('contacts', function (Blueprint $table) {
            $table->dropIndex('idx_contacts_is_read');
        });

        Schema::table('galleries', function (Blueprint $table) {
            $table->dropIndex('idx_galleries_created_at');
        });
    }
};
