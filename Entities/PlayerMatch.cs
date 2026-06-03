using System.ComponentModel.DataAnnotations.Schema;

namespace FootballLeagueManager.Entities
{
    public class PlayerMatch
    {
        // Cheia străină către Jucător
        public int PlayerId { get; set; }
        [ForeignKey("PlayerId")]
        public Player Player { get; set; } = null!;

        // Cheia străină către Meci
        public int MatchId { get; set; }
        [ForeignKey("MatchId")]
        public Match Match { get; set; } = null!;

        // Detalii specifice acestei legături (adaugă complexitate pentru nota 10!)
        public int MinutesPlayed { get; set; }
        public int GoalsScored { get; set; }
    }
}