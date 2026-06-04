using System.ComponentModel.DataAnnotations.Schema;

namespace FootballLeagueManager.Entities
{
    public class PlayerMatch
    {
        
        public int PlayerId { get; set; }
        [ForeignKey("PlayerId")]
        public Player Player { get; set; } = null!;

        
        public int MatchId { get; set; }
        [ForeignKey("MatchId")]
        public Match Match { get; set; } = null!;

        
        public int MinutesPlayed { get; set; }
        public int GoalsScored { get; set; }
    }
}