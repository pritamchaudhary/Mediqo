export const specialties = ['General physician', 'Gynecologist', 'Dermatologist', 'Pediatricians', 'Neurologist', 'Gastroenterologist']

export const parseSpecialty = value => {
    const text = String(value || '').trim()
    return specialties.find(item => item.toLowerCase() === text.toLowerCase()) || null
}

export const suggestSpecialty = async (question, fetcher = fetch) => {
    if (!process.env.NVIDIA_API_KEY) throw new Error('AI guide is not configured')
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000)
    try {
        const response = await fetcher('https://integrate.api.nvidia.com/v1/chat/completions', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${process.env.NVIDIA_API_KEY}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: process.env.NVIDIA_MODEL || 'nvidia/nemotron-3.5-lightning-30b-a3b',
                temperature: 0,
                max_tokens: 300,
                stream: false,
                messages: [
                    { role: 'system', content: `You route a user's appointment search to one of these categories: ${specialties.join(', ')}. Return only the exact category name. Do not diagnose, advise treatment, ask for details, or repeat the user's text. If unsure, return General physician.` },
                    { role: 'user', content: question }
                ]
            }),
            signal: controller.signal
        })
        if (!response.ok) throw new Error('AI guide is temporarily unavailable')
        const data = await response.json()
        return parseSpecialty(data?.choices?.[0]?.message?.content) || 'General physician'
    } finally {
        clearTimeout(timeout)
    }
}
