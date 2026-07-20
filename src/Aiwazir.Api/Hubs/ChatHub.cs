using Microsoft.AspNetCore.SignalR;
using Aiwazir.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace Aiwazir.Api.Hubs;

[Authorize]
public class ChatHub : Hub<IChatClient>
{
    private readonly IChatService _chatService;

    public ChatHub(IChatService chatService)
    {
        _chatService = chatService;
    }

    public async Task SendPrompt(ChatPromptRequest request)
    {
        var userId = GetUserId();
        if (userId == Guid.Empty)
        {
            await Clients.Caller.ResponseError("Unauthorized");
            return;
        }

        try
        {
            await foreach (var chunk in _chatService.StreamResponseAsync(userId, new Aiwazir.Application.Interfaces.ChatPromptRequest
            {
                ConversationId = request.ConversationId,
                MessageId = request.MessageId,
                Model = request.Model,
                Prompt = request.Prompt,
                DocumentIds = request.DocumentIds,
                ImageIds = request.ImageIds
            }))
            {
                await Clients.Caller.ReceiveChunk(chunk);
            }
            await Clients.Caller.ResponseComplete(request.MessageId ?? Guid.NewGuid().ToString());
        }
        catch (OperationCanceledException)
        {
            await Clients.Caller.ResponseStopped();
        }
        catch (Exception ex)
        {
            await Clients.Caller.ResponseError(ex.Message);
        }
    }

    public async Task StopGeneration()
    {
        var userId = GetUserId();
        await _chatService.CancelStreamAsync(userId);
        await Clients.Caller.ResponseStopped();
    }

    private Guid GetUserId()
    {
        var id = Context.User?.FindFirstValue(ClaimTypes.NameIdentifier)
                 ?? Context.User?.FindFirstValue("sub");
        return Guid.TryParse(id, out var guid) ? guid : Guid.Empty;
    }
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
