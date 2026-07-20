using Aiwazir.Application.DTOs;
using Aiwazir.Application.Interfaces;
using Aiwazir.Domain.Entities;
using AutoMapper;

namespace Aiwazir.Application.Mappings;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<Conversation, ConversationDto>()
            .ForMember(dest => dest.Messages, opt => opt.MapFrom(src => src.Messages.OrderBy(m => m.CreatedAt)));
        CreateMap<Message, MessageDto>();
    }
}
