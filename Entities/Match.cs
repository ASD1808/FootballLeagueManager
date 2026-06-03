using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FootballLeagueManager.Entities
{
    public class Match
    {
        [Key]
        public int Id { get; set; }

        public DateTime MatchDate { get; set; }

        // Legătura către echipa gazdă
        public int HomeTeamId { get; set; }
        [ForeignKey("HomeTeamId")]
        public Team HomeTeam { get; set; } = null!;

        // Legătura către echipa oaspete
        public int AwayTeamId { get; set; }
        [ForeignKey("AwayTeamId")]
        public Team AwayTeam { get; set; } = null!;

        public int HomeScore { get; set; }
        public int AwayScore { get; set; }

        // Legătura pentru relația Many-to-Many (care jucători au jucat în acest meci)
        public ICollection<PlayerMatch> PlayerMatches { get; set; } = new List<PlayerMatch>();
    }
}