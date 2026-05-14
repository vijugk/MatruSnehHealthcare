package com.matrusneh.health.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavController
import kotlinx.coroutines.delay

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun KickCounterScreen(navController: NavController) {
    var count by remember { mutableStateOf(0) }
    var isEnabled by remember { mutableStateOf(true) }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Kick Counter") },
                navigationIcon = {
                    IconButton(onClick = { navController.popBackStack() }) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Back")
                    }
                }
            )
        }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Text(text = "Kicks Today", fontSize = 24.sp)
            Text(text = "$count", fontSize = 80.sp, color = MaterialTheme.colorScheme.primary)
            
            Spacer(modifier = Modifier.height(48.dp))
            
            Button(
                onClick = {
                    if (isEnabled) {
                        count++
                        isEnabled = false
                    }
                },
                enabled = isEnabled,
                modifier = Modifier.size(200.dp),
                shape = CircleShape,
                colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.primary)
            ) {
                Text(text = "TAP", fontSize = 32.sp)
            }
            
            LaunchedEffect(key1 = isEnabled) {
                if (!isEnabled) {
                    delay(2000L) // Prevent double tap
                    isEnabled = true
                }
            }
            
            Spacer(modifier = Modifier.height(32.dp))
            Text(text = "Wait 2 seconds between taps", color = Color.Gray)
        }
    }
}
