namespace FootballLeagueManager.DTOs
{
    public class PlayerDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Position { get; set; } = string.Empty; // Portar, Atacant, etc.
        public int JerseyNumber { get; set; }

        
        public int TeamId { get; set; }
    }
}