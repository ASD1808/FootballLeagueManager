using System.ComponentModel.DataAnnotations;
using System.Numerics;

namespace FootballLeagueManager.Entities
{
    public class Team
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        public string City { get; set; } = string.Empty;

        public int FoundedYear { get; set; }

        
        public ICollection<Player> Players { get; set; } = new List<Player>();
    }
}