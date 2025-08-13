using Microsoft.EntityFrameworkCore;
using BlurApi.Models;

namespace BlurApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
            Console.WriteLine("Connected to database.");
        }

        public DbSet<Enterprise> Enterprises { get; set; }
        
    }
}