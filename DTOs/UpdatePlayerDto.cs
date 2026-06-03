using System.ComponentModel.DataAnnotations;

namespace FootballLeagueManager.DTOs
{
    public class UpdatePlayerDto
    {
        [Required(ErrorMessage = "Numele jucătorului este obligatoriu.")]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Poziția este obligatorie.")]
        public string Position { get; set; } = string.Empty;

        public int JerseyNumber { get; set; }

        [Required(ErrorMessage = "Jucătorul trebuie să aparțină de o echipă (TeamId).")]
        public int TeamId { get; set; }
    }
}