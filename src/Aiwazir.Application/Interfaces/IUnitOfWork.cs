namespace Aiwazir.Application.Interfaces;

public interface IUnitOfWork
{
    Task SaveChangesAsync();
}
