using Aiwazir.Application.DTOs;
using Aiwazir.Application.Interfaces;
using Aiwazir.Domain.Entities;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Configuration;

namespace Aiwazir.Application.Services;

public class FileService : IFileService
{
    private readonly IRepository<UploadedDocument> _documentRepo;
    private readonly IRepository<UploadedImage> _imageRepo;
    private readonly string _uploadRoot;

    private static readonly HashSet<string> DocumentMimeTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    };

    private static readonly HashSet<string> ImageMimeTypes = new(StringComparer.OrdinalIgnoreCase)
    {
        "image/jpeg", "image/png", "image/gif", "image/webp", "image/bmp"
    };

    public FileService(IRepository<UploadedDocument> documentRepo, IRepository<UploadedImage> imageRepo, IConfiguration config)
    {
        _documentRepo = documentRepo;
        _imageRepo = imageRepo;
        _uploadRoot = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");
    }

    public async Task<FileUploadResultDto> SaveDocumentAsync(Guid userId, IFormFile file)
    {
        if (!DocumentMimeTypes.Contains(file.ContentType))
            throw new InvalidOperationException("Unsupported document type");

        var fileName = $"{Guid.NewGuid()}_{Path.GetFileName(file.FileName)}";
        var path = Path.Combine(_uploadRoot, "documents", fileName);
        await using var stream = File.Create(path);
        await file.CopyToAsync(stream);

        var doc = new UploadedDocument
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            FileName = file.FileName,
            ContentType = file.ContentType,
            Size = file.Length,
            StoragePath = path,
            UploadedAt = DateTime.UtcNow
        };
        await _documentRepo.AddAsync(doc);
        await _documentRepo.SaveChangesAsync();

        return new FileUploadResultDto
        {
            Id = doc.Id,
            FileName = doc.FileName,
            ContentType = doc.ContentType,
            Size = doc.Size,
            Url = $"/uploads/documents/{fileName}",
            UploadedAt = doc.UploadedAt
        };
    }

    public async Task<FileUploadResultDto> SaveImageAsync(Guid userId, IFormFile file)
    {
        if (!ImageMimeTypes.Contains(file.ContentType))
            throw new InvalidOperationException("Unsupported image type");

        var fileName = $"{Guid.NewGuid()}_{Path.GetFileName(file.FileName)}";
        var path = Path.Combine(_uploadRoot, "images", fileName);
        await using var stream = File.Create(path);
        await file.CopyToAsync(stream);

        var img = new UploadedImage
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            FileName = file.FileName,
            ContentType = file.ContentType,
            Size = file.Length,
            StoragePath = path,
            UploadedAt = DateTime.UtcNow
        };
        await _imageRepo.AddAsync(img);
        await _imageRepo.SaveChangesAsync();

        return new FileUploadResultDto
        {
            Id = img.Id,
            FileName = img.FileName,
            ContentType = img.ContentType,
            Size = img.Size,
            Url = $"/uploads/images/{fileName}",
            UploadedAt = img.UploadedAt
        };
    }

    public async Task<(Stream FileStream, string ContentType, string FileName)> DownloadAsync(Guid userId, Guid fileId)
    {
        var doc = await _documentRepo.GetByIdAsync(fileId);
        if (doc != null)
        {
            if (doc.UserId != userId) throw new UnauthorizedAccessException();
            var stream = File.OpenRead(doc.StoragePath);
            return (stream, doc.ContentType, doc.FileName);
        }

        var img = await _imageRepo.GetByIdAsync(fileId);
        if (img != null)
        {
            if (img.UserId != userId) throw new UnauthorizedAccessException();
            var stream = File.OpenRead(img.StoragePath);
            return (stream, img.ContentType, img.FileName);
        }

        throw new FileNotFoundException();
    }
}
