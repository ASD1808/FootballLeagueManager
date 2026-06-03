using FootballLeagueManager.DTOs;
using FootballLeagueManager.Entities;
using FootballLeagueManager.Repositories;

namespace FootballLeagueManager.Services
{
    public class PlayerService : IPlayerService
    {
        private readonly IPlayerRepository _playerRepository;

        public PlayerService(IPlayerRepository playerRepository)
        {
            _playerRepository = playerRepository;
        }

        public async Task<IEnumerable<PlayerDto>> GetAllPlayersAsync()
        {
            var players = await _playerRepository.GetAllAsync();

            return players.Select(p => new PlayerDto
            {
                Id = p.Id,
                Name = p.Name,
                Position = p.Position,
                JerseyNumber = p.JerseyNumber,
                TeamId = p.TeamId // Aici transmitem ID-ul echipei
            });
        }

        public async Task<PlayerDto?> GetPlayerByIdAsync(int id)
        {
            var player = await _playerRepository.GetByIdAsync(id);
            if (player == null) return null;

            return new PlayerDto
            {
                Id = player.Id,
                Name = player.Name,
                Position = player.Position,
                JerseyNumber = player.JerseyNumber,
                TeamId = player.TeamId
            };
        }

        public async Task<PlayerDto> CreatePlayerAsync(CreatePlayerDto createDto)
        {
            var newPlayer = new Player
            {
                Name = createDto.Name,
                Position = createDto.Position,
                JerseyNumber = createDto.JerseyNumber,
                TeamId = createDto.TeamId // Salvăm legătura cu echipa
            };

            var savedPlayer = await _playerRepository.AddAsync(newPlayer);

            return new PlayerDto
            {
                Id = savedPlayer.Id,
                Name = savedPlayer.Name,
                Position = savedPlayer.Position,
                JerseyNumber = savedPlayer.JerseyNumber,
                TeamId = savedPlayer.TeamId
            };
        }

        public async Task<bool> UpdatePlayerAsync(int id, UpdatePlayerDto updateDto)
        {
            var player = await _playerRepository.GetByIdAsync(id);
            if (player == null) return false;

            player.Name = updateDto.Name;
            player.Position = updateDto.Position;
            player.JerseyNumber = updateDto.JerseyNumber;
            player.TeamId = updateDto.TeamId;

            await _playerRepository.UpdateAsync(player);
            return true;
        }

        public async Task<bool> DeletePlayerAsync(int id)
        {
            var player = await _playerRepository.GetByIdAsync(id);
            if (player == null) return false;

            await _playerRepository.DeleteAsync(player);
            return true;
        }
    }
}