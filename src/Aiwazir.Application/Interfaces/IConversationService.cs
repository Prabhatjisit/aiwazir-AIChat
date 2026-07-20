using Aiwazir.Application.DTOs;

namespace Aiwazir.Application.Interfaces;

public interface IConversationService
{
    Task<IEnumerable<ConversationListDto>> GetConversationsAsync(Guid userId, string? search = null);
    Task<ConversationDto?> GetByIdAsync(Guid userId, Guid id);
    Task<ConversationDto> CreateAsync(Guid userId, CreateConversationDto dto);
    Task<bool> UpdateAsync(Guid userId, Guid id, UpdateConversationDto dto);
    Task<bool> DeleteAsync(Guid userId, Guid id);
    Task<bool> TogglePinAsync(Guid userId, Guid id);
}
