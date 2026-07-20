using Aiwazir.Application.DTOs;

namespace Aiwazir.Application.Interfaces;

public interface IDashboardService
{
    Task<UserDashboardDto> GetUserDashboardAsync(Guid userId);
    Task<AdminDashboardDto> GetAdminDashboardAsync();
}
