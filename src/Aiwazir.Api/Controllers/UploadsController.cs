using Microsoft.AspNetCore.Mvc;
using Aiwazir.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace Aiwazir.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class UploadsController : ControllerBase
{
    private readonly IFileService _fileService;

    public UploadsController(IFileService fileService)
    {
        _fileService = fileService;
    }

    [HttpPost("documents")]
    [RequestSizeLimit(50_000_000)]
    public async Task<IActionResult> UploadDocument(IFormFile file)
    {
        var userId = User.GetUserId();
        var result = await _fileService.SaveDocumentAsync(userId, file);
        return Ok(result);
    }

    [HttpPost("images")]
    [RequestSizeLimit(20_000_000)]
    public async Task<IActionResult> UploadImage(IFormFile file)
    {
        var userId = User.GetUserId();
        var result = await _fileService.SaveImageAsync(userId, file);
        return Ok(result);
    }

    [HttpGet("{id:guid}/download")]
    public async Task<IActionResult> Download(Guid id)
    {
        var userId = User.GetUserId();
        var (stream, contentType, fileName) = await _fileService.DownloadAsync(userId, id);
        return File(stream, contentType, fileName);
    }
}
