package com.matrusneh.health.data.local

import androidx.room.Database
import androidx.room.RoomDatabase
import androidx.room.TypeConverters
import com.matrusneh.health.data.model.Kick
import com.matrusneh.health.data.model.NutritionTask
import com.matrusneh.health.data.model.Reminder

@Database(entities = [Kick::class, NutritionTask::class, Reminder::class], version = 1)
@TypeConverters(Converters::class)
abstract class AppDatabase : RoomDatabase() {
    abstract fun localDao(): LocalDao
}
