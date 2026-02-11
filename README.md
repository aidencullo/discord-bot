# Discord Bot

A Discord bot built with discord.js v14.

## Setup

1. Clone this repository
2. Run `npm install` to install dependencies
3. Create a `.env` file based on `.env.example`
4. Add your Discord bot token and client ID to `.env`
5. Run `npm start` to start the bot

## Getting Your Bot Token

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to the "Bot" section and create a bot
4. Copy the token and add it to your `.env` file
5. Copy the Application ID (Client ID) from the "General Information" section

## Inviting the Bot

Use this URL to invite your bot (replace CLIENT_ID with your actual client ID):
```
https://discord.com/api/oauth2/authorize?client_id=CLIENT_ID&permissions=2048&scope=bot%20applications.commands
```

## Commands

- `/ping` - Check bot latency
- `/help` - Show available commands
- `/info` - Display bot information
