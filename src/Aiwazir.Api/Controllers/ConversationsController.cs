using Microsoft.AspNetCore.Mvc;
using Aiwazir.Application.DTOs;
using Aiwazir.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace Aiwazir.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ConversationsController : ControllerBase
{
    private readonly IConversationService _conversationService;

    public ConversationsController(IConversationService conversationService)
    {
        _conversationService = conversationService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ConversationListDto>>> GetConversations([FromQuery] string? search)
    {
        var userId = User.GetUserId();
        var result = await _conversationService.GetConversationsAsync(userId, search);
        return Ok(result);
    }

    [HttpPost]
    public async Task<ActionResult<ConversationDto>> Create(CreateConversationDto dto)
    {
        var userId = User.GetUserId();
        var conversation = await _conversationService.CreateAsync(userId, dto);
        return CreatedAtAction(nameof(GetById), new { id = conversation.Id }, conversation);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<ConversationDto>> GetById(Guid id)
    {
        var userId = User.GetUserId();
        var result = await _conversationService.GetByIdAsync(userId, id);
        if (result is null) return NotFound();
        return Ok(result);
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, UpdateConversationDto dto)
    {
        var userId = User.GetUserId();
        var success = await _conversationService.UpdateAsync(userId, id, dto);
        if (!success) return NotFound();
        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var userId = User.GetUserId();
        var success = await _conversationService.DeleteAsync(userId, id);
        if (!success) return NotFound();
        return NoContent();
    }

    [HttpPost("{id:guid}/pin")]
    public async Task<IActionResult> TogglePin(Guid id)
    {
        var userId = User.GetUserId();
        var success = await _conversationService.TogglePinAsync(userId, id);
        if (!success) return NotFound();
        return NoContent();
    }
}
