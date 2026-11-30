#include <Arduino.h>
#include <WiFi.h>
#include <esp_now.h>

void onReceive(const esp_now_recv_info_t *info, const uint8_t *data, int len) {
    if (len != sizeof(int)) {
        Serial.println("Ongeldig formaat ontvangen!");
        return;
    }

    int receivedNumber;
    memcpy(&receivedNumber, data, sizeof(receivedNumber));

    Serial.print("Ontvangen getal: ");
    Serial.println(receivedNumber);
}

void setup() {
    Serial.begin(115200);
    WiFi.mode(WIFI_STA);

    if (esp_now_init() != ESP_OK) {
        Serial.println("ESP-NOW starten mislukt!");
        return;
    }

    esp_now_register_recv_cb(onReceive);

    Serial.println("HUB gestart!");
    Serial.println("Wachten op getallen...");
}

void loop() {
}