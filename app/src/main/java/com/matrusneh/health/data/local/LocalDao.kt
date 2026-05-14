package com.matrusneh.health.data.local

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import com.matrusneh.health.data.model.Kick
import com.matrusneh.health.data.model.NutritionTask
import com.matrusneh.health.data.model.Reminder
import kotlinx.coroutines.flow.Flow

@Dao
interface LocalDao {
    @Query("SELECT * FROM kicks ORDER BY timestamp DESC")
    fun getAllKicks(): Flow<List<Kick>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertKick(kick: Kick)

    @Query("SELECT * FROM nutrition WHERE date = :date")
    fun getNutritionForDate(date: String): Flow<List<NutritionTask>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertNutrition(task: NutritionTask)

    @Query("SELECT * FROM reminders ORDER BY timestamp ASC")
    fun getAllReminders(): Flow<List<Reminder>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertReminder(reminder: Reminder)
}
