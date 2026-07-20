using Aiwazir.Application.DTOs;
using Microsoft.AspNetCore.Http;

namespace Aiwazir.Application.Interfaces;

public interface IFileService
{
    Task<FileUploadResultDto> SaveDocumentAsync(Guid userId, IFormFile file);
    Task<FileUploadResultDto> SaveImageAsync(Guid userId, IFormFile file);
    Task<(Stream FileStream, string ContentType, string FileName)> DownloadAsync(Guid userId, Guid fileId);
}
