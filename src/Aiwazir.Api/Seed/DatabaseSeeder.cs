using Aiwazir.Domain.Entities;
using Aiwazir.Infrastructure.Data;
using Aiwazir.Infrastructure.Identity;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace Aiwazir.Api.Seed;

public static class DatabaseSeeder
{
    public static async Task SeedDefaultUserAsync(IServiceProvider services)
    {
        using var scope = services.CreateScope();
        var sp = scope.ServiceProvider;

        var context = sp.GetRequiredService<AppDbContext>();
        var userStore = sp.GetRequiredService<IUserStore<User>>();
        var passwordHasher = new PasswordHasher<User>();

        const string defaultEmail = "admin@aiwazir.com";
        const string defaultPassword = "Admin@1234";

        // Case-insensitive check via EF Core directly to match SQLite default collation
        // and avoid relying on UserStore normalization quirks.
        var existing = await context.Users
            .FirstOrDefaultAsync(u => u.Email != null && u.Email.ToLower() == defaultEmail.ToLower());
        if (existing != null) return;

        var user = new User
        {
            Id = Guid.NewGuid(),
            Email = defaultEmail,
            FirstName = "Admin",
            LastName = "User",
            Role = "Admin",
            SubscriptionPlan = "Free",
            EmailConfirmed = true
        };
        user.PasswordHash = passwordHasher.HashPassword(user, defaultPassword);

        await ((AiwazirUserStore)userStore).CreateAsync(user, CancellationToken.None);

        Console.WriteLine($"[Seeder] Default user created: {defaultEmail} / {defaultPassword}");
    }
}
