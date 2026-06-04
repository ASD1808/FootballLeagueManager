using FootballLeagueManager.DTOs;
using FootballLeagueManager.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FootballLeagueManager.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PlayersController : ControllerBase
    {
        private readonly IPlayerService _playerService;

        public PlayersController(IPlayerService playerService)
        {
            _playerService = playerService;
        }

        // GET: /api/players
        [HttpGet]
        public async Task<IActionResult> GetAllPlayers()
        {
            var players = await _playerService.GetAllPlayersAsync();
            return Ok(players); // Status 200
        }

        // GET: /api/players/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetPlayerById(int id)
        {
            var player = await _playerService.GetPlayerByIdAsync(id);
            if (player == null) return NotFound(); // Status 404

            return Ok(player); // Status 200
        }

        // POST: /api/players
        [HttpPost]
        public async Task<IActionResult> CreatePlayer([FromBody] CreatePlayerDto createDto)
        {
            var newPlayer = await _playerService.CreatePlayerAsync(createDto);
            return CreatedAtAction(nameof(GetPlayerById), new { id = newPlayer.Id }, newPlayer); // Status 201
        }

        // PUT: /api/players/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePlayer(int id, [FromBody] UpdatePlayerDto updateDto)
        {
            var updated = await _playerService.UpdatePlayerAsync(id, updateDto);
            if (!updated) return NotFound(); // Status 404

            return NoContent(); // Status 204
        }

        // DELETE: /api/players/{id}
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeletePlayer(int id)
        {
            var deleted = await _playerService.DeletePlayerAsync(id);
            if (!deleted) return NotFound(); // Status 404

            return NoContent(); // Status 204
        }
    }
}