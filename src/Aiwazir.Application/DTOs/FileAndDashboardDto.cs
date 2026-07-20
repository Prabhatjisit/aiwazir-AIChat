namespace Aiwazir.Application.DTOs;

public class FileUploadResultDto
{
    public Guid Id { get; set; }
    public string FileName { get; set; } = string.Empty;
    public string ContentType { get; set; } = string.Empty;
    public long Size { get; set; }
    public string Url { get; set; } = string.Empty;
    public DateTime UploadedAt { get; set; }
}

public class UserDashboardDto
{
    public int TotalChats { get; set; }
    public long TokensUsed { get; set; }
    public int DocumentsUploaded { get; set; }
    public long StorageUsedBytes { get; set; }
    public List<MonthlyUsageDto> MonthlyUsage { get; set; } = new();
}

public class MonthlyUsageDto
{
    public string Month { get; set; } = string.Empty;
    public long Tokens { get; set; }
    public int Chats { get; set; }
}

public class AdminDashboardDto
{
    public int TotalUsers { get; set; }
    public int ActiveUsers { get; set; }
    public long TotalTokensUsed { get; set; }
    public int DocumentsUploaded { get; set; }
    public long StorageUsedBytes { get; set; }
    public List<MonthlyUsageDto> MonthlyUsage { get; set; } = new();
    public List<PlanDistributionDto> PlanDistribution { get; set; } = new();
}

public class PlanDistributionDto
{
    public string Plan { get; set; } = string.Empty;
    public int Count { get; set; }
}
