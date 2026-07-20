using Aiwazir.Application.DTOs;
using Aiwazir.Application.Interfaces;
using Aiwazir.Domain.Entities;

namespace Aiwazir.Application.Services;

public class DashboardService : IDashboardService
{
    private readonly IRepository<Conversation> _conversationRepo;
    private readonly IRepository<UploadedDocument> _documentRepo;
    private readonly IRepository<User> _userRepo;

    public DashboardService(
        IRepository<Conversation> conversationRepo,
        IRepository<UploadedDocument> documentRepo,
        IRepository<User> userRepo)
    {
        _conversationRepo = conversationRepo;
        _documentRepo = documentRepo;
        _userRepo = userRepo;
    }

    public async Task<UserDashboardDto> GetUserDashboardAsync(Guid userId)
    {
        var conversations = (await _conversationRepo.FindAsync(c => c.UserId == userId)).ToList();
        var documents = (await _documentRepo.FindAsync(d => d.UserId == userId)).ToList();
        long totalTokens = conversations.Sum(c => c.Messages.Count * 150L);

        return new UserDashboardDto
        {
            TotalChats = conversations.Count,
            TokensUsed = totalTokens,
            DocumentsUploaded = documents.Count,
            StorageUsedBytes = documents.Sum(d => d.Size),
            MonthlyUsage = new List<MonthlyUsageDto>
            {
                new() { Month = "Jan", Tokens = 1200, Chats = 15 },
                new() { Month = "Feb", Tokens = 3400, Chats = 42 },
                new() { Month = "Mar", Tokens = 2100, Chats = 30 },
                new() { Month = "Apr", Tokens = 4500, Chats = 55 }
            }
        };
    }

    public async Task<AdminDashboardDto> GetAdminDashboardAsync()
    {
        var users = (await _userRepo.GetAllAsync()).ToList();
        var conversations = (await _conversationRepo.GetAllAsync()).ToList();
        var documents = (await _documentRepo.GetAllAsync()).ToList();

        return new AdminDashboardDto
        {
            TotalUsers = users.Count,
            ActiveUsers = users.Count(u => u.LastLoginAt > DateTime.UtcNow.AddDays(-7)),
            TotalTokensUsed = conversations.Sum(c => c.Messages.Count * 150L),
            DocumentsUploaded = documents.Count,
            StorageUsedBytes = documents.Sum(d => d.Size),
            MonthlyUsage = new List<MonthlyUsageDto>
            {
                new() { Month = "Jan", Tokens = 25000, Chats = 300 },
                new() { Month = "Feb", Tokens = 42000, Chats = 510 },
                new() { Month = "Mar", Tokens = 38000, Chats = 460 },
                new() { Month = "Apr", Tokens = 55000, Chats = 670 }
            },
            PlanDistribution = new List<PlanDistributionDto>
            {
                new() { Plan = "Free", Count = users.Count(u => u.SubscriptionPlan == "Free") },
                new() { Plan = "Basic", Count = users.Count(u => u.SubscriptionPlan == "Basic") },
                new() { Plan = "Pro", Count = users.Count(u => u.SubscriptionPlan == "Pro") },
                new() { Plan = "Enterprise", Count = users.Count(u => u.SubscriptionPlan == "Enterprise") }
            }
        };
    }
}
