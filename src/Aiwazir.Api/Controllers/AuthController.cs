using Microsoft.AspNetCore.Mvc;
using Aiwazir.Application.DTOs;
using Aiwazir.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace Aiwazir.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<ActionResult<AuthResponseDto>> Register(RegisterDto dto)
    {
        var result = await _authService.RegisterAsync(dto);
        return Ok(result);
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponseDto>> Login(LoginDto dto)
    {
        var result = await _authService.LoginAsync(dto);
        if (result is null) return Unauthorized(new { message = "Invalid credentials" });
        return Ok(result);
    }

    [HttpPost("refresh")]
    public async Task<ActionResult<AuthResponseDto>> Refresh(RefreshTokenDto dto)
    {
        var result = await _authService.RefreshTokenAsync(dto);
        if (result is null) return Unauthorized(new { message = "Invalid token" });
        return Ok(result);
    }

    [HttpPost("forgot-password")]
    public async Task<IActionResult> ForgotPassword(ForgotPasswordDto dto)
    {
        await _authService.ForgotPasswordAsync(dto);
        return Ok(new { message = "If account exists, reset email sent" });
    }

    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPassword(ResetPasswordDto dto)
    {
        var success = await _authService.ResetPasswordAsync(dto);
        if (!success) return BadRequest(new { message = "Reset failed" });
        return Ok(new { message = "Password reset successfully" });
    }

    [HttpPost("google-login")]
    public async Task<ActionResult<AuthResponseDto>> GoogleLogin(GoogleLoginDto dto)
    {
        var result = await _authService.GoogleLoginAsync(dto);
        if (result is null) return Unauthorized();
        return Ok(result);
    }

    [HttpPost("microsoft-login")]
    public async Task<ActionResult<AuthResponseDto>> MicrosoftLogin(MicrosoftLoginDto dto)
    {
        var result = await _authService.MicrosoftLoginAsync(dto);
        if (result is null) return Unauthorized();
        return Ok(result);
    }

    [Authorize]
    [HttpPost("change-password")]
    public async Task<IActionResult> ChangePassword(ChangePasswordDto dto)
    {
        var userId = User.GetUserId();
        var success = await _authService.ChangePasswordAsync(userId, dto);
        if (!success) return BadRequest(new { message = "Password change failed" });
        return Ok(new { message = "Password changed" });
    }
}
