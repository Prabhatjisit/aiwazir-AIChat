using Aiwazir.Application.DTOs;
using Aiwazir.Application.Interfaces;
using Aiwazir.Domain.Entities;
using System.Collections.Concurrent;
using System.Runtime.CompilerServices;
using System.Text;

namespace Aiwazir.Application.Services;

public class ChatService : IChatService
{
    private readonly IRepository<Conversation> _conversationRepo;
    private readonly IRepository<User> _userRepo;
    private readonly IRepository<UploadedDocument> _documentRepo;
    private readonly IRepository<UploadedImage> _imageRepo;
    private readonly IUnitOfWork _unitOfWork;
    private static readonly ConcurrentDictionary<Guid, CancellationTokenSource> _tokens = new();

    private readonly string[] _simulatedResponse = new[]
    {
        "I'll help you with that. ",
        "Based on your question, ",
        "here's what you need to know: ",
        "**Aiwazir** is designed to deliver enterprise-grade AI chatbot experiences. ",
        "It supports real-time streaming via SignalR, JWT authentication, multiple AI models, ",
        "secure file uploads, and responsive dark/light themes. ",
        "You can extend it by adding new AI providers in the `AiProvider` configuration. ",
        "\n\n```typescript\nconst app = angular.bootstrap(document, ['app']);\n```\n\n",
        "Let me know if you need a deeper integration or a specific customization."
    };

    public ChatService(
        IRepository<Conversation> conversationRepo,
        IRepository<User> userRepo,
        IRepository<UploadedDocument> documentRepo,
        IRepository<UploadedImage> imageRepo,
        IUnitOfWork unitOfWork)
    {
        _conversationRepo = conversationRepo;
        _userRepo = userRepo;
        _documentRepo = documentRepo;
        _imageRepo = imageRepo;
        _unitOfWork = unitOfWork;
    }

    public async IAsyncEnumerable<string> StreamResponseAsync(
        Guid userId,
        ChatPromptRequest request,
        [EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        var cts = new CancellationTokenSource();
        _tokens[userId] = cts;
        using var linked = CancellationTokenSource.CreateLinkedTokenSource(cts.Token, cancellationToken);

        Conversation conversation;
        if (request.ConversationId.HasValue)
        {
            conversation = (await _conversationRepo.GetByIdAsync(request.ConversationId.Value))!;
            if (conversation == null || conversation.UserId != userId) throw new InvalidOperationException("Conversation not found");
        }
        else
        {
            conversation = new Conversation
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                Title = request.Prompt.Length > 30 ? request.Prompt[..30] + "..." : request.Prompt,
                Model = request.Model,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
                Messages = new List<Message>()
            };
            await _conversationRepo.AddAsync(conversation);
        }

        conversation.Messages.Add(new Message
        {
            Id = Guid.NewGuid(),
            ConversationId = conversation.Id,
            Role = "user",
            Content = request.Prompt,
            Model = request.Model,
            CreatedAt = DateTime.UtcNow
        });

        var responseBuilder = new StringBuilder();
        conversation.Messages.Add(new Message
        {
            Id = Guid.NewGuid(),
            ConversationId = conversation.Id,
            Role = "assistant",
            Content = "",
            Model = request.Model,
            CreatedAt = DateTime.UtcNow
        });
        var assistantMessage = conversation.Messages.Last();

        try
        {
            foreach (var chunk in _simulatedResponse)
            {
                linked.Token.ThrowIfCancellationRequested();
                responseBuilder.Append(chunk);
                assistantMessage.Content = responseBuilder.ToString();
                await Task.Delay(120, linked.Token);
                yield return chunk;
            }

            conversation.UpdatedAt = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
        }
        finally
        {
            _tokens.TryRemove(userId, out _);
        }
    }

    public Task CancelStreamAsync(Guid userId)
    {
        if (_tokens.TryGetValue(userId, out var cts))
        {
            cts.Cancel();
        }
        return Task.CompletedTask;
    }
}
