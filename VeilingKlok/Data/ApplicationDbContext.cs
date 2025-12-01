using Microsoft.EntityFrameworkCore;
using VeilingKlok.Models;

namespace VeilingKlok.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        // Existing Products table
        public DbSet<Product> Products { get; set; }

        // ✅ NEW Users (Gebruikers) table
        public DbSet<Gebruiker> Gebruikers { get; set; }
    }
}
