document.addEventListener('DOMContentLoaded', () => {
    const getGoatBtn = document.querySelector('#get-goat-btn');
    const goatContainer = document.querySelector('#goat-container');
    const apiKeyInput = document.querySelector('#api-key-input');

    // Зберігаємо ключ у браузері, щоб не вводити щоразу
    const savedKey = localStorage.getItem('hf_goat_key');
    if (savedKey) apiKeyInput.value = savedKey;

    const prompts = [
        { ua: "Коза-модниця в сонцезахисних окулярах і шубі на подіумі", en: "fashionista female goat wearing designer sunglasses and luxury fur coat walking on a fashion runway, photorealistic, 4k" },
        { ua: "Козел-модник у стильному костюмі та кросівках", en: "stylish male goat with beard wearing streetwear hoodie, gold chain and cool sneakers, urban photography, 4k" },
        { ua: "Коза і козел на романтичному побаченні", en: "a stylish female goat and a handsome male goat on a romantic dinner date with candles, funny realistic photo" },
        { ua: "Компанія кіз відривається на дискотеці під диско-кулею", en: "a group of party goats dancing wildly at a nightclub disco with neon lights and disco ball, realistic photo" },
        { ua: "Кози тусять у домі престарілих, грають у шахи і п'ють чай", en: "funny goats wearing glasses and cardigans hanging out in a cozy retirement home playing chess and drinking tea, realistic" },
        { ua: "Кози літають над будинком на реактивних ранцях", en: "group of goats flying in the sky over a suburban house wearing jetpacks, epic realistic photo" },
        { ua: "Коза з величезним чемоданом в аеропорту", en: "a goat standing in an international airport terminal holding a big suitcase and passport, realistic photo" },
        { ua: "Коза-капітан на палубі великого корабля", en: "a goat wearing a captain hat steering a big ship in the ocean, cinematic lighting, realistic" },
        { ua: "Коза відпочиває на пляжі в шезлонгу з коктейлем", en: "a goat relaxing on a tropical beach lounge chair wearing sunglasses with a coconut drink, realistic" },
        { ua: "Коза вчиться в університеті за партою в окулярах", en: "a smart goat wearing reading glasses sitting at a university desk writing in a notebook, realistic" },
        { ua: "Коза-програміст працює в офісі за ноутбуком", en: "a goat wearing a tie working seriously on a laptop in a modern office, photorealistic" },
        { ua: "Коза з котиком і собакою разом роблять селфі", en: "a goat, a cute cat and a happy dog taking a selfie together outdoors, funny realistic photo" },
        { ua: "Коза-космонавт у відкритому космосі", en: "a goat wearing a NASA spacesuit floating in outer space with Earth in the background, 4k realistic" },
        { ua: "Козел-качок у спортзалі піднімає штангу", en: "a muscular male goat in a gym lifting heavy weights, dramatic lighting, realistic" }
    ];

    async function getGoat() {
        const apiKey = apiKeyInput.value.trim();
        if (!apiKey) {
            goatContainer.innerHTML = `<p style="color:#ee5253;">Спочатку встав API ключ Hugging Face зверху!</p>`;
            return;
        }

        localStorage.setItem('hf_goat_key', apiKey);
        const randomScene = prompts[Math.floor(Math.random() * prompts.length)];

        getGoatBtn.disabled = true;
        goatContainer.innerHTML = `<p>Нейромережа малює: «${randomScene.ua}»... (5–15 сек)</p>`;

        try {
            const response = await fetch(
                "https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell",
                {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${apiKey}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        inputs: randomScene.en,
                        parameters: { seed: Math.floor(Math.random() * 1000000) }
                    })
                }
            );

            if (!response.ok) {
                const errText = await response.text();
                throw new Error(`Помилка ${response.status}: ${errText}`);
            }

            const blob = await response.blob();
            const imageUrl = URL.createObjectURL(blob);

            goatContainer.innerHTML = `
                <img src="${imageUrl}" alt="Коза">
                <p class="caption">${randomScene.ua}</p>
            `;
        } catch (error) {
            console.error(error);
            goatContainer.innerHTML = `<p style="color:#ee5253;">Не вийшло згенерувати. Перевір ключ або спробуй ще раз.<br><small>${error.message}</small></p>`;
        } finally {
            getGoatBtn.disabled = false;
        }
    }

    getGoatBtn.addEventListener("click", getGoat);
});
