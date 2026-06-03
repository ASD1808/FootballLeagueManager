using FootballLeagueManager.DTOs;
using FootballLeagueManager.Entities;
using FootballLeagueManager.Repositories;

namespace FootballLeagueManager.Services
{
    public class TeamService : ITeamService
    {
        private readonly ITeamRepository _teamRepository;

        public TeamService(ITeamRepository teamRepository)
        {
            _teamRepository = teamRepository;
        }

        public async Task<IEnumerable<TeamDto>> GetAllTeamsAsync()
        {
            var teams = await _teamRepository.GetAllAsync();
            return teams.Select(t => new TeamDto
            {
                Id = t.Id,
                Name = t.Name,
                City = t.City,
                FoundedYear = t.FoundedYear
            });
        }

        public async Task<TeamDto?> GetTeamByIdAsync(int id)
        {
            var team = await _teamRepository.GetByIdAsync(id);
            if (team == null) return null;

            return new TeamDto
            {
                Id = team.Id,
                Name = team.Name,
                City = team.City,
                FoundedYear = team.FoundedYear
            };
        }

        public async Task<TeamDto> CreateTeamAsync(CreateTeamDto createDto)
        {
            var newTeam = new Team
            {
                Name = createDto.Name,
                City = createDto.City,
                FoundedYear = createDto.FoundedYear
            };

            var savedTeam = await _teamRepository.AddAsync(newTeam);

            return new TeamDto
            {
                Id = savedTeam.Id,
                Name = savedTeam.Name,
                City = savedTeam.City,
                FoundedYear = savedTeam.FoundedYear
            };
        }

        // --- METODE NOI ADAUGATE MAI JOS ---
        public async Task<bool> UpdateTeamAsync(int id, UpdateTeamDto updateDto)
        {
            var team = await _teamRepository.GetByIdAsync(id);
            if (team == null) return false; // Nu am găsit echipa

            // Modificăm datele entității
            team.Name = updateDto.Name;
            team.City = updateDto.City;
            team.FoundedYear = updateDto.FoundedYear;

            await _teamRepository.UpdateAsync(team);
            return true;
        }

        public async Task<bool> DeleteTeamAsync(int id)
        {
            var team = await _teamRepository.GetByIdAsync(id);
            if (team == null) return false;

            await _teamRepository.DeleteAsync(team);
            return true;
        }
    }
}