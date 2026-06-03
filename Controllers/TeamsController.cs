using FootballLeagueManager.DTOs;
using FootballLeagueManager.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace FootballLeagueManager.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TeamsController : ControllerBase
    {
        private readonly ITeamService _teamService;

        public TeamsController(ITeamService teamService)
        {
            _teamService = teamService;
        }

        // GET: /api/teams
        [HttpGet]
        public async Task<IActionResult> GetAllTeams()
        {
            var teams = await _teamService.GetAllTeamsAsync();
            return Ok(teams); // Status 200
        }

        // POST: /api/teams
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> CreateTeam([FromBody] CreateTeamDto createDto)
        {
            var newTeam = await _teamService.CreateTeamAsync(createDto);
            return CreatedAtAction(nameof(GetTeamById), new { id = newTeam.Id }, newTeam); // Status 201
        }

        // --- METODE NOI ADAUGATE MAI JOS ---

        // GET: /api/teams/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetTeamById(int id)
        {
            var team = await _teamService.GetTeamByIdAsync(id);
            if (team == null) return NotFound(); // Status 404

            return Ok(team); // Status 200
        }

        // PUT: /api/teams/{id}
        [Authorize]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTeam(int id, [FromBody] UpdateTeamDto updateDto)
        {
            var updated = await _teamService.UpdateTeamAsync(id, updateDto);
            if (!updated) return NotFound(); // Status 404

            return NoContent(); // Status 204 (cerut explicit la proiect)
        }

        // DELETE: /api/teams/{id}
        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTeam(int id)
        {
            var deleted = await _teamService.DeleteTeamAsync(id);
            if (!deleted) return NotFound(); // Status 404

            return NoContent(); // Status 204 (cerut explicit la proiect)
        }
    }
}