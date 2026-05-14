package com.matrusneh.health.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavController
import com.matrusneh.health.ui.navigation.Screen

@Composable
fun DashboardScreen(navController: NavController) {
    Scaffold(
        bottomBar = { BottomNavigationBar(navController) }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(16.dp)
        ) {
            HeaderDashboard()
            Spacer(modifier = Modifier.height(24.dp))
            BabyGrowthCard()
            Spacer(modifier = Modifier.height(24.dp))
            FeatureGrid(navController)
        }
    }
}

@Composable
fun HeaderDashboard() {
    Column {
        Text(text = "Hello, Mother", style = MaterialTheme.typography.titleLarge)
        Text(text = "You are in Week 24 of pregnancy", color = Color.Gray)
    }
}

@Composable
fun BabyGrowthCard() {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.secondary)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text("Your Baby is as big as a Pomegranate!", fontWeight = FontWeight.Bold, color = Color.White)
            Spacer(modifier = Modifier.height(8.dp))
            Text("Length: 11.4 inches | Weight: 1.3 lbs", color = Color.White.copy(alpha = 0.8f))
        }
    }
}

@Composable
fun FeatureGrid(navController: NavController) {
    LazyVerticalGrid(
        columns = GridCells.Fixed(2),
        horizontalArrangement = Arrangement.spacedBy(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item { FeatureCard("Kick Counter", Icons.Default.Favorite, Color(0xFFFF4081)) { navController.navigate(Screen.KickCounter.route) } }
        item { FeatureCard("Nutrition", Icons.Default.Restaurant, Color(0xFF4CAF50)) { navController.navigate(Screen.Nutrition.route) } }
        item { FeatureCard("Reminders", Icons.Default.Notifications, Color(0xFF2196F3)) { navController.navigate(Screen.Reminders.route) } }
        item { FeatureCard("Emergency", Icons.Default.Warning, Color(0xFFF44336)) { navController.navigate(Screen.Emergency.route) } }
    }
}

@Composable
fun FeatureCard(title: String, icon: ImageVector, color: Color, onClick: () -> Unit) {
    Card(
        modifier = Modifier
            .height(120.dp)
            .clickable { onClick() },
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = color.copy(alpha = 0.1f))
    ) {
        Box(contentAlignment = Alignment.Center, modifier = Modifier.fillMaxSize()) {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Icon(icon, contentDescription = null, tint = color, modifier = Modifier.size(32.dp))
                Spacer(modifier = Modifier.height(8.dp))
                Text(text = title, fontWeight = FontWeight.Medium, color = color)
            }
        }
    }
}

@Composable
fun BottomNavigationBar(navController: NavController) {
    NavigationBar {
        NavigationBarItem(
            icon = { Icon(Icons.Default.Home, contentDescription = "Home") },
            label = { Text("Home") },
            selected = true,
            onClick = { navController.navigate(Screen.Dashboard.route) }
        )
        NavigationBarItem(
            icon = { Icon(Icons.Default.Chat, contentDescription = "AI Chat") },
            label = { Text("Chat") },
            selected = false,
            onClick = { navController.navigate(Screen.Chat.route) }
        )
        NavigationBarItem(
            icon = { Icon(Icons.Default.Person, contentDescription = "Profile") },
            label = { Text("Profile") },
            selected = false,
            onClick = { navController.navigate(Screen.Profile.route) }
        )
    }
}
