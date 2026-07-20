using Aiwazir.Application.DTOs;
using Aiwazir.Application.Interfaces;
using Aiwazir.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using System.Security.Cryptography;
using System.Text;

namespace Aiwazir.Application.Services;

public class AuthService : IAuthService
{
    private readonly IRepository<User> _userRepo;
    private readonly ITokenService _tokenService;
    private readonly IPasswordHasher<User> _passwordHasher;

    public AuthService(IRepository<User> userRepo, ITokenService tokenService, IPasswordHasher<User> passwordHasher)
    {
        _userRepo = userRepo;
        _tokenService = tokenService;
        _passwordHasher = passwordHasher;
    }

    public async Task<AuthResponseDto?> RegisterAsync(RegisterDto dto)
    {
        var existing = await _userRepo.SingleOrDefaultAsync(u => u.Email == dto.Email);
        if (existing != null) return null;

        var user = new User
        {
            Email = dto.Email,
            FirstName = dto.FirstName,
            LastName = dto.LastName,
            Role = "User",
            SubscriptionPlan = "Free",
            EmailConfirmed = false,
            RefreshToken = _tokenService.GenerateRefreshToken(),
            RefreshTokenExpiry = _tokenService.GetRefreshTokenExpiry()
        };
        user.PasswordHash = _passwordHasher.HashPassword(user, dto.Password);

        await _userRepo.AddAsync(user);
        await _userRepo.SaveChangesAsync();

        return CreateResponse(user);
    }

    public async Task<AuthResponseDto?> LoginAsync(LoginDto dto)
    {
        var user = await _userRepo.SingleOrDefaultAsync(u => u.Email == dto.Email);
        if (user is null) return null;

        var result = _passwordHasher.VerifyHashedPassword(user, user.PasswordHash, dto.Password);
        if (result == PasswordVerificationResult.Failed) return null;

        user.RefreshToken = _tokenService.GenerateRefreshToken();
        user.RefreshTokenExpiry = _tokenService.GetRefreshTokenExpiry();
        user.LastLoginAt = DateTime.UtcNow;
        _userRepo.Update(user);
        await _userRepo.SaveChangesAsync();

        return CreateResponse(user);
    }

    public async Task<AuthResponseDto?> RefreshTokenAsync(RefreshTokenDto dto)
    {
        var user = await _userRepo.SingleOrDefaultAsync(u => u.RefreshToken == dto.RefreshToken);
        if (user is null || user.RefreshTokenExpiry <= DateTime.UtcNow) return null;

        user.RefreshToken = _tokenService.GenerateRefreshToken();
        user.RefreshTokenExpiry = _tokenService.GetRefreshTokenExpiry();
        _userRepo.Update(user);
        await _userRepo.SaveChangesAsync();

        return CreateResponse(user);
    }

    public async Task ForgotPasswordAsync(ForgotPasswordDto dto)
    {
        await Task.CompletedTask;
    }

    public async Task<bool> ResetPasswordAsync(ResetPasswordDto dto)
    {
        await Task.CompletedTask;
        return true;
    }

    public async Task<bool> ChangePasswordAsync(Guid userId, ChangePasswordDto dto)
    {
        await Task.CompletedTask;
        return true;
    }

    public async Task<AuthResponseDto?> GoogleLoginAsync(GoogleLoginDto dto)
    {
        await Task.CompletedTask;
        return null;
    }

    public async Task<AuthResponseDto?> MicrosoftLoginAsync(MicrosoftLoginDto dto)
    {
        await Task.CompletedTask;
        return null;
    }

    private AuthResponseDto CreateResponse(User user)
    {
        var access = _tokenService.GenerateAccessToken(user.Id, user.Email, user.Role);
        var profile = new UserProfileDto(user.Id, user.Email, user.FirstName, user.LastName, user.Role, user.SubscriptionPlan);
        return new AuthResponseDto(access, user.RefreshToken, profile);
    }
}
