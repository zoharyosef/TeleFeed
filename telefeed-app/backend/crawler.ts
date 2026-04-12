import { addOrUpdateChannel, getTopChannels } from './supabase/client';

console.log("Starting Telefeed Discovery Crawler...");

async function mockCrawl() {
    console.log("Mocking channel discovery...");

    const seedChannels = [
        {
            telegram_id: 1001234567,
            username: 'techcrunch',
            title: 'TechCrunch News',
            description: 'Latest technology news and information on startups.',
            language: 'en',
            region: 'us',
            popularity_score: 9500
        },
        {
            telegram_id: 1009876543,
            username: 'bbuk_news',
            title: 'UK Breaking News',
            description: 'Top headlines and breaking news from the United Kingdom.',
            language: 'en',
            region: 'uk',
            popularity_score: 8200
        }
    ];

    for (const channel of seedChannels) {
        console.log(`Discovered channel: ${channel.title}`);

        const result = await addOrUpdateChannel(channel);
        if (result) {
            console.log(`Saved ${channel.username} to database.`);
        }
    }

    console.log("Mock crawl complete. Fetching top channels from DB for US region:");
    const topChannels = await getTopChannels('us', 'en', 5);
    console.log("Top US Channels:", topChannels);
}

mockCrawl().catch(console.error);
