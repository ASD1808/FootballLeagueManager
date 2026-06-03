namespace FootballLeagueManager.DTOs
{
    public class AuthResponseDto
    {
        public bool IsSuccess { get; set; }
        public string? Token { get; set; }
        public string Message { get; set; } = string.Empty;
    }
}