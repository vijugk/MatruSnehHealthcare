package com.matrusneh.health.service

import com.google.ai.client.generativeai.GenerativeModel
import com.google.ai.client.generativeai.type.content

class GeminiService(apiKey: String) {
    private val model = GenerativeModel(
        modelName = "gemini-1.5-flash",
        apiKey = apiKey
    )

    suspend fun getResponse(prompt: String): String {
        return try {
            val response = model.generateContent(
                content {
                    text(prompt)
                }
            )
            response.text ?: "I am sorry, I couldn't understand that."
        } catch (e: Exception) {
            "Error: ${e.message}"
        }
    }
}
