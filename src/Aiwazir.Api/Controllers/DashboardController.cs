using Microsoft.AspNetCore.Mvc;
using Aiwazir.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace Aiwazir.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _dashboardService;

    public DashboardController(IDashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    [HttpGet]
    public async Task<IActionResult> GetDashboard()
    {
        var userId = User.GetUserId();
        var data = await _dashboardService.GetUserDashboardAsync(userId);
        return Ok(data);
    }

    [Authorize(Policy = "Admin")]
    [HttpGet("admin")]
    public async Task<IActionResult> GetAdminDashboard()
    {
        var data = await _dashboardService.GetAdminDashboardAsync();
        return Ok(data);
    }
}
