
import { isBotOwner } from '../../config/bot.js';

export default {
  name: 'panel_set_ad_submit',

  async execute(interaction, client) {
    if (!isBotOwner(interaction.user.id)) {
      return interaction.reply({
        content: 'You are not authorized to use this panel.',
        ephemeral: true,
      });
    }

    const message = interaction.fields
      .getTextInputValue('ad_message')
      .trim();

    if (!message) {
      return interaction.reply({
        content: 'Please enter a message.',
        ephemeral: true,
      });
    }

    client.panelAdMessage = message;

    return interaction.reply({
      content: 'Your message has been saved successfully!',
      ephemeral: true,
    });
  },
};
