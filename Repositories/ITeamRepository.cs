using FootballLeagueManager.Entities;

namespace FootballLeagueManager.Repositories
{
    public interface ITeamRepository
    {
        Task<IEnumerable<Team>> GetAllAsync();
        Task<Team?> GetByIdAsync(int id);
        Task<Team> AddAsync(Team team);
        Task UpdateAsync(Team team);     // NOU
        Task DeleteAsync(Team team);     // NOU
    }
}