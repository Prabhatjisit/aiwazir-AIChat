namespace Aiwazir.Application.DTOs;

public class ConversationDto
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Model { get; set; } = "GPT";
    public bool IsPinned { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
    public List<MessageDto> Messages { get; set; } = new();
}

public class ConversationListDto
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Model { get; set; } = "GPT";
    public bool IsPinned { get; set; }
    public DateTime UpdatedAt { get; set; }
    public int MessageCount { get; set; }
}

public class CreateConversationDto
{
    public string Title { get; set; } = "New Chat";
    public string Model { get; set; } = "GPT";
}

public class UpdateConversationDto
{
    public string Title { get; set; } = string.Empty;
}

public class MessageDto
{
    public Guid Id { get; set; }
    public string Role { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Model { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

public class ChatSendDto
{
    public Guid? ConversationId { get; set; }
    public string Model { get; set; } = "GPT";
    public string Prompt { get; set; } = string.Empty;
    public List<Guid> DocumentIds { get; set; } = new();
    public List<Guid> ImageIds { get; set; } = new();
}
