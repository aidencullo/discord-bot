const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Show available commands'),

    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x5865F2)
            .setTitle('📚 Bot Commands')
            .setDescription('Here are all available commands:')
            .addFields(
                { name: '/ping', value: 'Check bot latency and response time' },
                { name: '/help', value: 'Display this help message' },
                { name: '/info', value: 'Show bot information and statistics' }
            )
            .setTimestamp()
            .setFooter({ text: `Requested by ${interaction.user.tag}` });

        await interaction.reply({ embeds: [embed] });
    },
};
