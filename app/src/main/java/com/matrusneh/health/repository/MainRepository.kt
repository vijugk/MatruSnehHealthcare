package com.matrusneh.health.repository

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.matrusneh.health.data.local.LocalDao
import com.matrusneh.health.data.model.Kick
import com.matrusneh.health.data.model.NutritionTask
import com.matrusneh.health.data.model.Reminder
import com.matrusneh.health.data.model.UserProfile
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.tasks.await
import java.util.Date
import java.util.UUID

class MainRepository(
    private val firestore: FirebaseFirestore,
    private val auth: FirebaseAuth,
    private val localDao: LocalDao
) {
    val kicks: Flow<List<Kick>> = localDao.getAllKicks()
    val reminders: Flow<List<Reminder>> = localDao.getAllReminders()

    suspend fun saveKick() {
        val userId = auth.currentUser?.uid ?: return
        val kick = Kick(id = UUID.randomUUID().toString(), userId = userId, count = 1, timestamp = Date())
        
        // Save locally
        localDao.insertKick(kick)
        
        // Save to Firestore
        try {
            firestore.collection("kicks").document(kick.id).set(kick).await()
        } catch (e: Exception) {
            // Offline support handled by Room + Firebase persistence
        }
    }

    suspend fun addReminder(title: String, type: String, timestamp: Long) {
        val userId = auth.currentUser?.uid ?: return
        val reminder = Reminder(id = UUID.randomUUID().toString(), userId = userId, title = title, type = type, timestamp = timestamp)
        
        localDao.insertReminder(reminder)
        firestore.collection("reminders").document(reminder.id).set(reminder).await()
    }

    suspend fun getProfile(): UserProfile? {
        val userId = auth.currentUser?.uid ?: return null
        return firestore.collection("users").document(userId).get().await().toObject(UserProfile::class.java)
    }

    suspend fun saveProfile(profile: UserProfile) {
        val userId = auth.currentUser?.uid ?: return
        val p = profile.copy(uid = userId)
        firestore.collection("users").document(userId).set(p).await()
    }
}
