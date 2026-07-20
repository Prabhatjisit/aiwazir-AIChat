using Aiwazir.Application.DTOs;
using Aiwazir.Application.Interfaces;
using Aiwazir.Domain.Entities;
using AutoMapper;

namespace Aiwazir.Application.Services;

public class ConversationService : IConversationService
{
    private readonly IRepository<Conversation> _conversationRepo;
    private readonly IMapper _mapper;

    public ConversationService(IRepository<Conversation> conversationRepo, IMapper mapper)
    {
        _conversationRepo = conversationRepo;
        _mapper = mapper;
    }

    public async Task<IEnumerable<ConversationListDto>> GetConversationsAsync(Guid userId, string? search = null)
    {
        var conversations = await _conversationRepo.FindAsync(c => c.UserId == userId);

        if (!string.IsNullOrWhiteSpace(search))
        {
            conversations = conversations.Where(c => c.Title.Contains(search, StringComparison.OrdinalIgnoreCase));
        }

        return conversations
            .OrderByDescending(c => c.IsPinned)
            .ThenByDescending(c => c.UpdatedAt)
            .Select(c => new ConversationListDto
            {
                Id = c.Id,
                Title = c.Title,
                Model = c.Model,
                IsPinned = c.IsPinned,
                UpdatedAt = c.UpdatedAt,
                MessageCount = c.Messages.Count
            });
    }

    public async Task<ConversationDto?> GetByIdAsync(Guid userId, Guid id)
    {
        var conversation = await _conversationRepo.GetByIdAsync(id);
        if (conversation is null || conversation.UserId != userId) return null;
        return _mapper.Map<ConversationDto>(conversation);
    }

    public async Task<ConversationDto> CreateAsync(Guid userId, CreateConversationDto dto)
    {
        var conversation = new Conversation
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            Title = dto.Title,
            Model = dto.Model,
            IsPinned = false,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow,
            Messages = new List<Message>()
        };
        await _conversationRepo.AddAsync(conversation);
        await _conversationRepo.SaveChangesAsync();
        return _mapper.Map<ConversationDto>(conversation);
    }

    public async Task<bool> UpdateAsync(Guid userId, Guid id, UpdateConversationDto dto)
    {
        var conversation = await _conversationRepo.GetByIdAsync(id);
        if (conversation is null || conversation.UserId != userId) return false;

        conversation.Title = dto.Title;
        conversation.UpdatedAt = DateTime.UtcNow;
        _conversationRepo.Update(conversation);
        await _conversationRepo.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(Guid userId, Guid id)
    {
        var conversation = await _conversationRepo.GetByIdAsync(id);
        if (conversation is null || conversation.UserId != userId) return false;

        _conversationRepo.Delete(conversation);
        await _conversationRepo.SaveChangesAsync();
        return true;
    }

    public async Task<bool> TogglePinAsync(Guid userId, Guid id)
    {
        var conversation = await _conversationRepo.GetByIdAsync(id);
        if (conversation is null || conversation.UserId != userId) return false;

        conversation.IsPinned = !conversation.IsPinned;
        conversation.UpdatedAt = DateTime.UtcNow;
        _conversationRepo.Update(conversation);
        await _conversationRepo.SaveChangesAsync();
        return true;
    }
}
