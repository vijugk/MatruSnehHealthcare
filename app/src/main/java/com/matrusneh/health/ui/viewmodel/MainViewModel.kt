package com.matrusneh.health.ui.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.matrusneh.health.data.model.Kick
import com.matrusneh.health.repository.MainRepository
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

class MainViewModel(private val repository: MainRepository) : ViewModel() {
    val kicks: StateFlow<List<Kick>> = repository.kicks
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    fun saveKick() {
        viewModelScope.launch {
            repository.saveKick()
        }
    }

    fun addReminder(title: String, type: String, timestamp: Long) {
        viewModelScope.launch {
            repository.addReminder(title, type, timestamp)
        }
    }
}
