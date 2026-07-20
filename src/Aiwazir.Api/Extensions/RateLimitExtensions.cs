using Microsoft.AspNetCore.RateLimiting;
using System.Threading.RateLimiting;

namespace Aiwazir.Api.Extensions;

public static class RateLimitExtensions
{
    public static IServiceCollection AddRateLimiting(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddRateLimiter(options =>
        {
            options.AddFixedWindowLimiter("fixed", opt =>
            {
                opt.PermitLimit = 100;
                opt.Window = TimeSpan.FromMinutes(1);
                opt.QueueProcessingOrder = QueueProcessingOrder.OldestFirst;
                opt.QueueLimit = 2;
            });
        });
        return services;
    }

    public static IApplicationBuilder UseIpRateLimiting(this IApplicationBuilder app)
    {
        return app.UseRateLimiter();
    }
}
