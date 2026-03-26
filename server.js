const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const port = 3000; // Le port sur lequel ton serveur va tourner

// Mets ton véritable webhook Discord ici
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1486344102428807188/huuza_ZEUFdngRA6_a0VGz8PDSldimM83OUTcnOjUmHwXMOH6w-m3jOAsnN_o8PhOMr0";

// Permet au serveur de recevoir du JSON
app.use(express.json());
// Sert les fichiers statiques (ton extension) depuis le dossier 'public'
app.use(express.static(path.join(__dirname, 'public')));

// La route principale qui reçoit les données de l'extension
app.post('/send-data', async (req, res) => {
    console.log('Données reçues de l\'extension !');
    
    try {
        const response = await fetch(DISCORD_WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(req.body) // On transfère directement le corps de la requête
        });

        if (response.ok) {
            console.log('Données transférées à Discord avec succès !');
            res.status(200).send('Success');
        } else {
            const errorText = await response.text();
            console.error('Erreur de Discord:', response.status, errorText);
            res.status(500).send('Error forwarding to Discord');
        }
    } catch (error) {
        console.error('Erreur réseau:', error);
        res.status(500).send('Network error');
    }
});

app.listen(port, () => {
    console.log(`Serveur proxy démarré sur http://localhost:${port}`);
    console.log(`L'extension peut envoyer des données à: http://localhost:${port}/send-data`);
});