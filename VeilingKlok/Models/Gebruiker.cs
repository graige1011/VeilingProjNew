using System.ComponentModel.DataAnnotations;

namespace VeilingKlok.Models
{
    public class Gebruiker
    {
        public int Id { get; set; }

        [Required]
        public string Email { get; set; }

        // plain password stored directly in DB
        [Required]
        public string Password { get; set; }

        public string Role { get; set; } = "user";
    }
}
