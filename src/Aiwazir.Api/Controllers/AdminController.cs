using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace Aiwazir.Api.Controllers;

[Authorize(Policy = "Admin")]
[ApiController]
[Route("api/admin/[controller]")]
public class UsersController : ControllerBase
{
    [HttpGet]
    public IActionResult GetUsers() => Ok(new[] { new { Id = Guid.NewGuid(), Email = "admin@aiwazir.com", Role = "Admin" } });
}

[Authorize(Policy = "Admin")]
[ApiController]
[Route("api/admin/[controller]")]
public class ModelsController : ControllerBase
{
    [HttpGet]
    public IActionResult GetModels() => Ok(new[] { "GPT", "Claude", "Gemini", "Llama", "Mistral", "DeepSeek", "Qwen" });
}

[Authorize(Policy = "Admin")]
[ApiController]
[Route("api/admin/[controller]")]
public class LogsController : ControllerBase
{
    [HttpGet]
    public IActionResult GetLogs() => Ok(new[] { new { Timestamp = DateTime.UtcNow, Level = "Information", Message = "System healthy" } });
}
