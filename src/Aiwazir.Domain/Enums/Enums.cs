namespace Aiwazir.Domain.Enums;

public enum UserRole
{
    User,
    Admin
}

public enum Plan
{
    Free,
    Basic,
    Pro,
    Enterprise
}

public enum SupportedModel
{
    GPT,
    Claude,
    Gemini,
    Llama,
    Mistral,
    DeepSeek,
    Qwen
}

public enum FeedbackRating
{
    ThumbsDown = -1,
    Neutral = 0,
    ThumbsUp = 1
}
