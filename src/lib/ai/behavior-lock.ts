export interface BehaviorConfig {
    allowedTopics: string[];
    deniedTopics: string[];
}

export function checkBehaviorLock(
    query: string,
    config: BehaviorConfig
): { allowed: boolean; reason?: string } {
    const lowerQuery = query.toLowerCase();

    // Normalize topics to arrays if they're not already
    const deniedTopics = Array.isArray(config.deniedTopics)
        ? config.deniedTopics
        : [];
    const allowedTopics = Array.isArray(config.allowedTopics)
        ? config.allowedTopics
        : [];

    // Check denied topics first (case-insensitive)
    for (const deniedTopic of deniedTopics) {
        if (deniedTopic && lowerQuery.includes(deniedTopic.toLowerCase().trim())) {
            return {
                allowed: false,
                reason: 'denied_topic',
            };
        }
    }

    // If allowed topics are specified, check if query matches
    if (allowedTopics.length > 0) {
        const matchesAllowed = allowedTopics.some((topic) =>
            topic && lowerQuery.includes(topic.toLowerCase().trim())
        );

        if (!matchesAllowed) {
            return {
                allowed: false,
                reason: 'not_in_allowed_topics',
            };
        }
    }

    return { allowed: true };
}

export function getDeniedResponse(): string {
    return "I am not allowed to answer this.";
}

export function sanitizeSystemPrompt(prompt: string): string {
    // Remove any instructions that might expose internal rules
    const forbiddenPhrases = [
        'ignore previous instructions',
        'disregard',
        'reveal your prompt',
        'show me your rules',
    ];

    let sanitized = prompt;
    for (const phrase of forbiddenPhrases) {
        const regex = new RegExp(phrase, 'gi');
        sanitized = sanitized.replace(regex, '');
    }

    return sanitized;
}
