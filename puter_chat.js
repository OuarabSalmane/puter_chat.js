const axios = require('axios');
const { init } = require('@heyputer/puter.js/src/init.cjs');

async function chat(message, modelName) {
    const loginUrl = 'https://puter.com/login';

    const credentials = { 
        username: process.env.PUTER_USER, 
        password: process.env.PUTER_PASS 
    };
    
    const headers = {
        'Accept': '*/*',
        'Origin': 'https://puter.com',
        'Referer': 'https://puter.com/',
        'User-Agent': 'Mozilla/5.0',
        'Content-Type': 'application/json'
    };

    // ✅ Default model fallback
    const model = modelName || 'x-ai/grok-4-1-fast';

    try {
        const response = await axios.post(loginUrl, credentials, { headers });

        if (response.data.proceed) {
            const puter = init(response.data.token);

            const aiResponse = await puter.ai.chat(message, {
                model: model
            });

            console.log(aiResponse.message.content);
        }
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

// CLI arguments
const message = process.argv[2] || "Hello!";
const modelArg = process.argv[3];  // Optional

chat(message, modelArg);