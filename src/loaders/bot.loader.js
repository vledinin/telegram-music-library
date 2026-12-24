import { Telegraf }
    from 'telegraf'

export function loadBot() {

    const bot = new Telegraf(process.env.BOT_TOKEN)

    bot.start((ctx) => {

    ctx.reply(
        'Welcome to Telegram Music Library!'
    );
});

    return bot
}
