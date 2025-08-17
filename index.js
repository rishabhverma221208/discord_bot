import dotenv from "dotenv";
dotenv.config();

import { Client, Events, GatewayIntentBits } from 'discord.js';
import askGemini from "./gemini.js";
console.log(await askGemini("Hello Gemini!"));

const client = new Client({
     intents: [
        GatewayIntentBits.Guilds ,
        GatewayIntentBits.GuildMessages ,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ] 
    } );

client.on("messageCreate",async(message)=>{
    if(message.author.bot) return
    const content = message.content.trim();

    if (message.mentions.roles.some(role => role.name.toLowerCase() === "gemini")) {
        const prompt = content.slice(8).trim();
        if (!prompt) {
            return message.reply("Please provide a question or prompt.");
        }

        try {
            const ans = await askGemini(prompt);
            return message.reply(ans);
        } catch (err) {
            console.error("Bot error:", err);
            return message.reply("There was an error talking to Gemini.");
        }
    }
     else{
        message.reply({
            content: `Hi from bot 👋
        
        1.To ask Gemini something, just type your question like:
        **@gemini What is web devlopment?**
        
        Gemini will respond with an answer to your query. Feel free to ask anything!`
        });
    }
})

client.on('interactionCreate', interection =>{
    console.log(interection);
    interection.reply("Pong!!");
})

client.login(process.env.DISCORD_TOKEN);