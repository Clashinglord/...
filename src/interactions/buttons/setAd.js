
import { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } from 'discord.js';
import { isBotOwner } from '../../config/bot.js';

export default {
  name: 'panel_set_ad',

  async execute(interaction) {
    if (!isBotOwner(interaction.user.id)) {
      return interaction.reply({
        content: 'You are not authorized to use this panel.',
        ephemeral: true,
      });
    }

    const modal = new ModalBuilder()
      .setCustomId('panel_set_ad_submit')
      .setTitle('Set Ad Message');

    const messageInput = new TextInputBuilder()
      .setCustomId('ad_message')
      .setLabel('Enter your message')
      .setPlaceholder('Type your message here...')
      .setStyle(TextInputStyle.Paragraph)
      .setRequired(true)
      .setMaxLength(4000);

    modal.addComponents(
      new ActionRowBuilder().addComponents(messageInput)
    );

    await interaction.showModal(modal);
  },
};
