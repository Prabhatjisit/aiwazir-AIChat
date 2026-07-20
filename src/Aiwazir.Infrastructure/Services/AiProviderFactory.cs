using Aiwazir.Application.Interfaces;
using Microsoft.Extensions.Configuration;

namespace Aiwazir.Infrastructure.Services;

public class AiProviderFactory : IAiProviderFactory
{
    private readonly IConfiguration _configuration;

    public AiProviderFactory(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public IAiClient GetClient(string model)
    {
        return model.ToLowerInvariant() switch
        {
            "gpt" or "openai" => new OpenAiClient(_configuration),
            "claude" or "anthropic" => new AnthropicClient(_configuration),
            "gemini" or "google" => new GeminiClient(_configuration),
            "groq" => new GroqClient(_configuration),
            "llama" or "mistral" or "deepseek" or "qwen" => new OpenAiClient(_configuration, model),
            _ => new OpenAiClient(_configuration)
        };
    }
}

public interface IAiProviderFactory
{
    IAiClient GetClient(string model);
}

public interface IAiClient
{
    IAsyncEnumerable<string> StreamAsync(string prompt, CancellationToken cancellationToken = default);
}

public class OpenAiClient : IAiClient
{
    private readonly IConfiguration _configuration;
    private readonly string _model;

    public OpenAiClient(IConfiguration configuration, string model = "gpt-4o-mini")
    {
        _configuration = configuration;
        _model = model;
    }

    public async IAsyncEnumerable<string> StreamAsync(string prompt, [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        await Task.CompletedTask;
        yield break;
    }
}

public class AnthropicClient : IAiClient
{
    private readonly IConfiguration _configuration;

    public AnthropicClient(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public async IAsyncEnumerable<string> StreamAsync(string prompt, [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        await Task.CompletedTask;
        yield break;
    }
}

public class GeminiClient : IAiClient
{
    private readonly IConfiguration _configuration;

    public GeminiClient(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public async IAsyncEnumerable<string> StreamAsync(string prompt, [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        await Task.CompletedTask;
        yield break;
    }
}

public class GroqClient : IAiClient
{
    private readonly IConfiguration _configuration;

    public GroqClient(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public async IAsyncEnumerable<string> StreamAsync(string prompt, [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        await Task.CompletedTask;
        yield break;
    }
}
