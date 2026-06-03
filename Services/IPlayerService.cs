using FootballLeagueManager.DTOs;

namespace FootballLeagueManager.Services
{
    public interface IPlayerService
    {
        Task<IEnumerable<PlayerDto>> GetAllPlayersAsync();
        Task<PlayerDto?> GetPlayerByIdAsync(int id);
        Task<PlayerDto> CreatePlayerAsync(CreatePlayerDto createDto);
        Task<bool> UpdatePlayerAsync(int id, UpdatePlayerDto updateDto);
        Task<bool> DeletePlayerAsync(int id);
    }
}