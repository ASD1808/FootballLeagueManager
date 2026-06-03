using FootballLeagueManager.DTOs;

namespace FootballLeagueManager.Services
{
    public interface ITeamService
    {
        Task<IEnumerable<TeamDto>> GetAllTeamsAsync();
        Task<TeamDto?> GetTeamByIdAsync(int id);
        Task<TeamDto> CreateTeamAsync(CreateTeamDto createDto);
        Task<bool> UpdateTeamAsync(int id, UpdateTeamDto updateDto); // NOU
        Task<bool> DeleteTeamAsync(int id);                          // NOU
    }
}