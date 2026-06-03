using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FootballLeagueManager.Entities
{
    public class Player
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        public string Position { get; set; } = string.Empty; // ex: Portar, Atacant, Fundas

        public int JerseyNumber { get; set; }

        // Cheia străină (Foreign Key) - legătura către ID-ul echipei
        public int TeamId { get; set; }

        // Navigation property: Jucătorul aparține de o singură echipă
        [ForeignKey("TeamId")]
        public Team Team { get; set; } = null!;

        // Relația Many-to-Many: meciurile în care a jucat
        public ICollection<PlayerMatch> PlayerMatches { get; set; } = new List<PlayerMatch>();
    }
}