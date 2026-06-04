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
        private readonly ILogger<TeamsController> _logger;

        public TeamsController(ITeamService teamService, ILogger<TeamsController> logger)
        {
            _teamService = teamService;
            _logger = logger;
        }

        [HttpGet]
        public async Task<IActionResult> GetTeams()
        {
            _logger.LogInformation("Cineva a cerut lista de echipe.");
            var teams = await _teamService.GetAllTeamsAsync();
            return Ok(teams);
        }

        [Authorize]
        [HttpPost]
        public async Task<IActionResult> CreateTeam([FromBody] CreateTeamDto createDto)
        {
            _logger.LogInformation("Se încearcă crearea unei echipe noi.");
            var newTeam = await _teamService.CreateTeamAsync(createDto);
            return CreatedAtAction(nameof(GetTeamById), new { id = newTeam.Id }, newTeam);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetTeamById(int id)
        {
            var team = await _teamService.GetTeamByIdAsync(id);
            if (team == null) return NotFound();

            return Ok(team);
        }

        [Authorize]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTeam(int id, [FromBody] UpdateTeamDto updateDto)
        {
            var updated = await _teamService.UpdateTeamAsync(id, updateDto);
            if (!updated) return NotFound();

            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")] 
        public async Task<IActionResult> DeleteTeam(int id)
        {
            _logger.LogWarning("Adminul încearcă să șteargă echipa cu ID: {id}", id);
            var deleted = await _teamService.DeleteTeamAsync(id);
            if (!deleted) return NotFound();

            return NoContent();
        }
    }
}