using BlurApi.Data;
using BlurApi.Models;
using BlurApi.Models.Requests;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BlurApi.Controllers
{
    [ApiController]
    [Route("api/enterprises")]
    public class EnterpriseController : ControllerBase
    {
        private readonly AppDbContext _db;

        public EnterpriseController(AppDbContext db)
        {
            _db = db;
        }

        // Tüm şirketleri getir
        [HttpGet]
        public async Task<IActionResult> GetEnterprises()
        {
            try
            {
                var enterprises = await _db.Enterprises
                    .OrderByDescending(e => e.CreatedAt)
                    .ToListAsync();
                
                return GenericResponse.JustData(enterprises);
            }
            catch (Exception ex)
            {
                return HttpException.With(500, $"Şirketler getirilirken hata oluştu: {ex.Message}");
            }
        }

        // ID'ye göre şirket getir
        [HttpGet("{id}")]
        public async Task<IActionResult> GetEnterprise(Guid id)
        {
            try
            {
                var enterprise = await _db.Enterprises.FindAsync(id);
                
                if (enterprise == null)
                {
                    return HttpException.With(404, "Şirket bulunamadı");
                }
                
                return GenericResponse.JustData(enterprise);
            }
            catch (Exception ex)
            {
                return HttpException.With(500, $"Şirket getirilirken hata oluştu: {ex.Message}");
            }
        }

        // Yeni şirket oluştur
        [HttpPost]
        public async Task<IActionResult> CreateEnterprise([FromBody] Enterprise enterprise)
        {
            try
            {
                if (!ModelState.IsValid)
                {
                    return HttpException.With(400, "Geçersiz veri formatı");
                }

                // Vergi numarası benzersiz olmalı
                if (await _db.Enterprises.AnyAsync(e => e.TaxNumber == enterprise.TaxNumber))
                {
                    return HttpException.With(400, "Bu vergi numarası zaten kullanılıyor");
                }

                // Email benzersiz olmalı
                if (await _db.Enterprises.AnyAsync(e => e.Email == enterprise.Email))
                {
                    return HttpException.With(400, "Bu email adresi zaten kullanılıyor");
                }

                enterprise.Id = Guid.NewGuid();
                enterprise.CreatedAt = DateTime.UtcNow;
                enterprise.Verified = true;
                enterprise.Disabled = false;

                _db.Enterprises.Add(enterprise);
                await _db.SaveChangesAsync();

                return GenericResponse.JustData(enterprise);
            }
            catch (Exception ex)
            {
                return HttpException.With(500, $"Şirket oluşturulurken hata oluştu: {ex.Message}");
            }
        }

        // Şirket güncelle
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateEnterprise(Guid id, [FromBody] Enterprise enterprise)
        {
            try
            {
                var existingEnterprise = await _db.Enterprises.FindAsync(id);
                
                if (existingEnterprise == null)
                {
                    return HttpException.With(404, "Şirket bulunamadı");
                }

                // Vergi numarası kontrolü (kendi ID'si hariç)
                if (await _db.Enterprises.AnyAsync(e => e.TaxNumber == enterprise.TaxNumber && e.Id != id))
                {
                    return HttpException.With(400, "Bu vergi numarası zaten kullanılıyor");
                }

                // Email kontrolü (kendi ID'si hariç)
                if (await _db.Enterprises.AnyAsync(e => e.Email == enterprise.Email && e.Id != id))
                {
                    return HttpException.With(400, "Bu email adresi zaten kullanılıyor");
                }

                existingEnterprise.Title = enterprise.Title;
                existingEnterprise.Phone = enterprise.Phone;
                existingEnterprise.Email = enterprise.Email;
                existingEnterprise.Balance = enterprise.Balance;
                existingEnterprise.Address = enterprise.Address;
                existingEnterprise.TaxNumber = enterprise.TaxNumber;
                existingEnterprise.TaxProvince = enterprise.TaxProvince;
                existingEnterprise.TaxDistrict = enterprise.TaxDistrict;

                await _db.SaveChangesAsync();

                return GenericResponse.JustData(existingEnterprise);
            }
            catch (Exception ex)
            {
                return HttpException.With(500, $"Şirket güncellenirken hata oluştu: {ex.Message}");
            }
        }

        // Şirket durumunu değiştir (aktif/pasif)
        [HttpPatch("{id}/toggle-status")]
        public async Task<IActionResult> ToggleEnterpriseStatus(Guid id)
        {
            try
            {
                var enterprise = await _db.Enterprises.FindAsync(id);
                
                if (enterprise == null)
                {
                    return HttpException.With(404, "Şirket bulunamadı");
                }

                enterprise.Disabled = !enterprise.Disabled;
                await _db.SaveChangesAsync();

                return GenericResponse.JustData(new { 
                    id = enterprise.Id, 
                    disabled = enterprise.Disabled,
                    message = enterprise.Disabled ? "Şirket devre dışı bırakıldı" : "Şirket aktif hale getirildi"
                });
            }
            catch (Exception ex)
            {
                return HttpException.With(500, $"Şirket durumu değiştirilirken hata oluştu: {ex.Message}");
            }
        }

        // Şirket sil
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEnterprise(Guid id)
        {
            try
            {
                var enterprise = await _db.Enterprises.FindAsync(id);
                
                if (enterprise == null)
                {
                    return HttpException.With(404, "Şirket bulunamadı");
                }

                _db.Enterprises.Remove(enterprise);
                await _db.SaveChangesAsync();

                return GenericResponse.JustData(new { message = "Şirket başarıyla silindi" });
            }
            catch (Exception ex)
            {
                return HttpException.With(500, $"Şirket silinirken hata oluştu: {ex.Message}");
            }
        }
    }
} 