using System.ComponentModel.DataAnnotations;

namespace FootballLeagueManager.DTOs
{
    public class RegisterDto
    {
        [Required(ErrorMessage = "Email-ul este obligatoriu.")]
        [EmailAddress(ErrorMessage = "Format de email invalid.")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Parola este obligatorie.")]
        [MinLength(6, ErrorMessage = "Parola trebuie să aibă minim 6 caractere.")]
        public string Password { get; set; } = string.Empty;
    }
}