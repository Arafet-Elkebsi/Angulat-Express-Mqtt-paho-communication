const mqtt = require('mqtt');
const express = require('express');

const app = express();
const mqttClient = mqtt.connect('mqtt://localhost:1883');

// Subscribe to the broker
mqttClient.on('connect', () => {
    console.log('✅ Connected to MQTT broker');

    mqttClient.subscribe('angular/buttons', (err) => {  
    if (!err) {
        console.log('📡 Subscribed to angular/buttons');
        console.log('🚀 Ready to receive messages...');
    }
  });
});

mqttClient.on('message', (topic, message) => {
  console.log(`📩 Received on ${topic}: ${message.toString()}`);
});

app.listen(3000, () => console.log('🚀 Express server running on port 3000'));
