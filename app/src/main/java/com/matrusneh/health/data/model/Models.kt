package com.matrusneh.health.data.model

import androidx.room.Entity
import androidx.room.PrimaryKey
import com.google.firebase.firestore.ServerTimestamp
import java.util.Date

@Entity(tableName = "kicks")
data class Kick(
    @PrimaryKey val id: String = "",
    val userId: String = "",
    val count: Int = 1,
    @ServerTimestamp val timestamp: Date = Date()
)

@Entity(tableName = "nutrition")
data class NutritionTask(
    @PrimaryKey val id: String = "",
    val userId: String = "",
    val taskName: String = "",
    val isCompleted: Boolean = false,
    val date: String = "" // format yyyy-MM-dd
)

@Entity(tableName = "reminders")
data class Reminder(
    @PrimaryKey val id: String = "",
    val userId: String = "",
    val title: String = "",
    val type: String = "Check-up", // Vaccination or Check-up
    val timestamp: Long = 0L,
    val isDone: Boolean = false
)

data class UserProfile(
    val uid: String = "",
    val name: String = "",
    val age: Int = 0,
    val pregnancyMonth: Int = 1,
    val bloodGroup: String = "",
    val weight: Float = 0f,
    val medicalNotes: String = ""
)
