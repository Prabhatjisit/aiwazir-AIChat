namespace Aiwazir.Application.Interfaces;

public interface ITokenService
{
    string GenerateAccessToken(Guid userId, string email, string role);
    string GenerateRefreshToken();
    DateTime GetRefreshTokenExpiry();
}
