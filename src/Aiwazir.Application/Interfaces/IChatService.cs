using Aiwazir.Application.DTOs;

namespace Aiwazir.Application.Interfaces;

public interface IChatService
{
    IAsyncEnumerable<string> StreamResponseAsync(Guid userId, ChatPromptRequest request, CancellationToken cancellationToken = default);
    Task CancelStreamAsync(Guid userId);
}

public class ChatPromptRequest
{
    public Guid? ConversationId { get; set; }
    public string MessageId { get; set; } = Guid.NewGuid().ToString();
    public string Model { get; set; } = "GPT";
    public string Prompt { get; set; } = string.Empty;
    public List<Guid> DocumentIds { get; set; } = new();
    public List<Guid> ImageIds { get; set; } = new();
}
