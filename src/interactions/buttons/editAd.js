
import {
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
} from 'discord.js';

import { isBotOwner } from '../../config/bot.js';

export default {
  name: 'panel_edit_ad',

  async execute(interaction, client) {
    if (!isBotOwner(interaction.user.id)) {
      return interaction.reply({
        content: 'You are not authorized to use this panel.',
        ephemeral: true,
      });
    }

    const oldMessage = client.panelAdMessage || '';

    if (!oldMessage) {
      return interaction.reply({
        content: 'No saved message found. Please use Set Ad first.',
        ephemeral: true,
      });
    }

    const messageInput = new TextInputBuilder()
      .setCustomId('ad_message')
      .setLabel('Edit your saved message')
      .setStyle(TextInputStyle.Paragraph)
      .setValue(oldMessage)
      .setRequired(true)
      .setMaxLength(4000);

    const modal = new ModalBuilder()
      .setCustomId('panel_edit_ad_submit')
      .setTitle('Edit Ad Message')
      .addComponents(
        new ActionRowBuilder().addComponents(messageInput)
      );

    await interaction.showModal(modal);
  },
};
