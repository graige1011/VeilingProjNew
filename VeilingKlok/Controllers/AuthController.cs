using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using VeilingKlok.Data;
using VeilingKlok.Models;

namespace VeilingKlok.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _db;
        private readonly IConfiguration _config;

        public AuthController(ApplicationDbContext db, IConfiguration config)
        {
            _db = db;
            _config = config;
        }

        // REGISTER ------------------------------
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] Gebruiker user)
        {
            if (await _db.Gebruikers.AnyAsync(u => u.Email == user.Email))
                return BadRequest("Email already exists");

            // 🔥 Default role if user didn't choose anything
            if (string.IsNullOrWhiteSpace(user.Role))
                user.Role = "buyer";

            _db.Gebruikers.Add(user);
            await _db.SaveChangesAsync();

            return Ok("User registered");
        }

        // LOGIN --------------------------------
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] Gebruiker user)
        {
            var existing = await _db.Gebruikers
                .FirstOrDefaultAsync(u => u.Email == user.Email && u.Password == user.Password);

            if (existing == null)
                return Unauthorized("Invalid email or password");

            var token = GenerateJwtToken(existing);
            return Ok(new { token, role = existing.Role });
        }

        // TOKEN --------------------------------
        private string GenerateJwtToken(Gebruiker user)
        {
            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role)
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.Now.AddHours(6),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
