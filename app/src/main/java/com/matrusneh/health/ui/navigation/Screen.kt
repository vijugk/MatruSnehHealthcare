package com.matrusneh.health.ui.navigation

sealed class Screen(val route: String) {
    object Splash : Screen("splash")
    object Onboarding : Screen("onboarding")
    object Login : Screen("login")
    object Register : Screen("register")
    object Dashboard : Screen("dashboard")
    object KickCounter : Screen("kick_counter")
    object Nutrition : Screen("nutrition")
    object Reminders : Screen("reminders")
    object Profile : Screen("profile")
    object Chat : Screen("chat")
    object Emergency : Screen("emergency")
}
