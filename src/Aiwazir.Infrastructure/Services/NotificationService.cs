using Aiwazir.Application.Interfaces;
using Microsoft.AspNetCore.SignalR;

namespace Aiwazir.Infrastructure.Services;

public class NotificationService : INotificationService
{
    private readonly IHubContext<ChatHub, IChatClient> _hubContext;

    public NotificationService(IHubContext<ChatHub, IChatClient> hubContext)
    {
        _hubContext = hubContext;
    }

    public async Task SendToUserAsync(Guid userId, string title, string message)
    {
        await _hubContext.Clients.User(userId.ToString()).ReceiveChunk($"[{title}] {message}");
    }
}

public interface INotificationService
{
    Task SendToUserAsync(Guid userId, string title, string message);
}

public class ChatHub : Hub<IChatClient>
{
}
