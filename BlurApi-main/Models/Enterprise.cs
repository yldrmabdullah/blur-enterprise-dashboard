using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BlurApi.Models
{
    public class Enterprise
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();
        
        [Required]
        [StringLength(200)]
        public string Title { get; set; } = string.Empty;
        
        [Required]
        [RegularExpression(@"^90[0-9]{10}$", ErrorMessage = "Telefon numarası 90 ile başlamalı ve 12 haneli olmalıdır")]
        public string Phone { get; set; } = string.Empty;
        
        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;
        
        [Required]
        [Column(TypeName = "decimal(18,2)")]
        [Range(0, double.MaxValue, ErrorMessage = "Bakiye 0'dan büyük olmalıdır")]
        public decimal Balance { get; set; }
        
        public bool Verified { get; set; } = true;
        
        [Required]
        public string Address { get; set; } = string.Empty;
        
        [Required]
        [RegularExpression(@"^[0-9]{10}$", ErrorMessage = "Vergi numarası 10 haneli olmalıdır")]
        public string TaxNumber { get; set; } = string.Empty;
        
        [Required]
        public string TaxProvince { get; set; } = string.Empty;
        
        [Required]
        public string TaxDistrict { get; set; } = string.Empty;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public bool Disabled { get; set; } = false;
    }
} 