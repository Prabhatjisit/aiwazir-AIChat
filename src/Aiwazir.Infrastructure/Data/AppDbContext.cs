using Aiwazir.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Aiwazir.Infrastructure.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users { get; set; } = null!;
    public DbSet<Conversation> Conversations { get; set; } = null!;
    public DbSet<Message> Messages { get; set; } = null!;
    public DbSet<UploadedDocument> UploadedDocuments { get; set; } = null!;
    public DbSet<UploadedImage> UploadedImages { get; set; } = null!;
    public DbSet<PromptTemplate> PromptTemplates { get; set; } = null!;
    public DbSet<SubscriptionPlan> SubscriptionPlans { get; set; } = null!;
    public DbSet<ApiKey> ApiKeys { get; set; } = null!;
    public DbSet<UserFeedback> UserFeedbacks { get; set; } = null!;
    public DbSet<AuditLog> AuditLogs { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<User>()
            .Property(u => u.Role)
            .HasDefaultValue("User");

        modelBuilder.Entity<User>()
            .Property(u => u.SubscriptionPlan)
            .HasDefaultValue("Free");

        modelBuilder.Entity<Conversation>()
            .HasOne(c => c.User)
            .WithMany(u => u.Conversations)
            .HasForeignKey(c => c.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Message>()
            .HasOne(m => m.Conversation)
            .WithMany(c => c.Messages)
            .HasForeignKey(m => m.ConversationId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<UploadedDocument>()
            .HasOne(d => d.User)
            .WithMany(u => u.Documents)
            .HasForeignKey(d => d.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<UploadedImage>()
            .HasOne(i => i.User)
            .WithMany(u => u.Images)
            .HasForeignKey(i => i.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<SubscriptionPlan>()
            .HasData(
                new SubscriptionPlan
                {
                    Id = Guid.Parse("11111111-1111-1111-1111-111111111111"),
                    Name = "Free",
                    Description = "For individuals exploring AI",
                    PriceMonthly = 0,
                    PriceYearly = 0,
                    MaxTokens = 10000,
                    FileUploadEnabled = false,
                    ApiAccessEnabled = false,
                    PrioritySupport = false,
                    CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
                },
                new SubscriptionPlan
                {
                    Id = Guid.Parse("22222222-2222-2222-2222-222222222222"),
                    Name = "Basic",
                    Description = "For small teams",
                    PriceMonthly = 9.99m,
                    PriceYearly = 99.99m,
                    MaxTokens = 50000,
                    FileUploadEnabled = true,
                    ApiAccessEnabled = false,
                    PrioritySupport = false,
                    CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
                },
                new SubscriptionPlan
                {
                    Id = Guid.Parse("33333333-3333-3333-3333-333333333333"),
                    Name = "Pro",
                    Description = "For growing businesses",
                    PriceMonthly = 29.99m,
                    PriceYearly = 299.99m,
                    MaxTokens = 200000,
                    FileUploadEnabled = true,
                    ApiAccessEnabled = true,
                    PrioritySupport = true,
                    CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
                },
                new SubscriptionPlan
                {
                    Id = Guid.Parse("44444444-4444-4444-4444-444444444444"),
                    Name = "Enterprise",
                    Description = "Custom deployment and SLA",
                    PriceMonthly = 99.99m,
                    PriceYearly = 999.99m,
                    MaxTokens = 1000000,
                    FileUploadEnabled = true,
                    ApiAccessEnabled = true,
                    PrioritySupport = true,
                    CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
                }
            );
    }
}
