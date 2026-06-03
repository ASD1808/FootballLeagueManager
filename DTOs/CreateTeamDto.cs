using System.ComponentModel.DataAnnotations;

namespace FootballLeagueManager.DTOs
{
    public class CreateTeamDto
    {
        [Required(ErrorMessage = "Numele echipei este obligatoriu.")]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Orașul este obligatoriu.")]
        public string City { get; set; } = string.Empty;

        public int FoundedYear { get; set; }
    }
}
