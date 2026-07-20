namespace Aiwazir.Application.Interfaces;

public interface IChatClient
{
    Task ReceiveChunk(string chunk);
    Task ResponseComplete(string messageId);
    Task ResponseError(string error);
    Task ResponseStopped();
}
