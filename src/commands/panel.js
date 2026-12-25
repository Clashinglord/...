import {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} from 'discord.js';

import { isBotOwner } from '../config/bot.js';

export default {
  data: new SlashCommandBuilder()
    .setName('panel')
    .setDescription('Open the bot control panel'),

  async execute(interaction) {
    // Diagnostic logs
    console.log('========== PANEL DEBUG ==========');
    console.log('Panel user ID:', interaction.user.id);
    console.log('Configured owners:', process.env.OWNER_IDS);
    console.log('Owner check:', isBotOwner(interaction.user.id));
    console.log('=================================');

    // Owner authorization
    if (!isBotOwner(interaction.user.id)) {
      return interaction.reply({
        content: 'You are not authorized to use this panel.',
        ephemeral: true,
      });
    }

    const embed = new EmbedBuilder()
      .setColor('#5865F2')
      .setTitle('Titan Bot Control Panel')
      .setDescription(
        '**Advertisement Management Panel**\n\n' +
        'Use the buttons below to manage your settings.\n\n' +
        '🟢 Status: Ready'
      )
      .setFooter({
        text: 'Titan Bot • Control Panel',
      })
      .setTimestamp();

    const rows = [
      new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('panel_set_ad')
          .setLabel('Set Ad')
          .setStyle(ButtonStyle.Primary),

        new ButtonBuilder()
          .setCustomId('panel_edit_ad')
          .setLabel('Edit Ad')
          .setStyle(ButtonStyle.Secondary),

        new ButtonBuilder()
          .setCustomId('panel_add_channel')
          .setLabel('Add Channel')
          .setStyle(ButtonStyle.Primary),

        new ButtonBuilder()
          .setCustomId('panel_edit_channels')
          .setLabel('Edit Channels')
          .setStyle(ButtonStyle.Secondary),
      ),

      new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('panel_set_delay')
          .setLabel('Set Delay')
          .setStyle(ButtonStyle.Secondary),

        new ButtonBuilder()
          .setCustomId('panel_auto_reply')
          .setLabel('Auto Reply')
          .setStyle(ButtonStyle.Secondary),

        new ButtonBuilder()
          .setCustomId('panel_delay_mode')
          .setLabel('Delay Mode')
          .setStyle(ButtonStyle.Secondary),

        new ButtonBuilder()
          .setCustomId('panel_peak_mode')
          .setLabel('Peak Mode')
          .setStyle(ButtonStyle.Secondary),
      ),

      new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('panel_start')
          .setLabel('Start')
          .setStyle(ButtonStyle.Success),

        new ButtonBuilder()
          .setCustomId('panel_stop')
          .setLabel('Stop')
          .setStyle(ButtonStyle.Danger),

        new ButtonBuilder()
          .setCustomId('panel_refresh')
          .setLabel('Refresh')
          .setStyle(ButtonStyle.Primary),
      ),

      new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('panel_start_all')
          .setLabel('Start All')
          .setStyle(ButtonStyle.Success),

        new ButtonBuilder()
          .setCustomId('panel_stop_all')
          .setLabel('Stop All')
          .setStyle(ButtonStyle.Danger),
      ),

      new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId('panel_add_token')
          .setLabel('Add Token')
          .setStyle(ButtonStyle.Primary),

        new ButtonBuilder()
          .setCustomId('panel_edit_token')
          .setLabel('Edit Token')
          .setStyle(ButtonStyle.Secondary),

        new ButtonBuilder()
          .setCustomId('panel_remove_token')
          .setLabel('Remove Token')
          .setStyle(ButtonStyle.Danger),
      ),
    ];

    return interaction.reply({
      embeds: [embed],
      components: rows,
      ephemeral: true,
    });
  },
};
