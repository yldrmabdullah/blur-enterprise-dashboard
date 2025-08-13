# Enterprise Management System

Modern ve kullanıcı dostu şirket yönetim sistemi. React ve .NET teknolojileri kullanılarak geliştirilmiştir.

## 🚀 Özellikler

### Frontend (React)
- **Modern UI/UX**: TailwindCSS ve DaisyUI ile responsive tasarım
- **Real-time Updates**: Şirket listesi otomatik güncellenir
- **Advanced Filtering**: Şirket arama ve filtreleme
- **Form Validation**: Kapsamlı form doğrulama sistemi
- **Modal Management**: Profesyonel modal bileşenleri
- **Error Handling**: Kullanıcı dostu hata yönetimi

### Backend (.NET)
- **RESTful API**: Modern API tasarımı
- **Data Validation**: Güçlü veri doğrulama
- **Entity Framework**: Modern ORM kullanımı
- **Error Handling**: Kapsamlı hata yönetimi
- **CORS Support**: Güvenli cross-origin istekler

## 🛠️ Teknolojiler

### Frontend
- React 19.1
- Vite 6.3.5
- React Router 7.6.2
- TailwindCSS 4.1.10
- DaisyUI 5.0.43

### Backend
- .NET 9.0
- Entity Framework Core 9
- SQL Server
- CORS Policy

## 📁 Proje Yapısı

```
src/
├── components/          # Yeniden kullanılabilir bileşenler
├── routes/             # Sayfa bileşenleri
├── requests/           # API çağrıları
├── utils/              # Yardımcı fonksiyonlar
└── assets/             # Statik dosyalar
```

## 🚀 Kurulum

### Frontend
```bash
cd blur-challenge-frontend-main
npm install
npm run dev
```

### Backend
```bash
cd BlurApi-main
dotnet run
```

## 🌐 API Endpoints

- `GET /api/enterprises` - Tüm şirketleri listele
- `POST /api/enterprises` - Yeni şirket oluştur
- `GET /api/enterprises/{id}` - Şirket detayı
- `PUT /api/enterprises/{id}` - Şirket güncelle
- `PATCH /api/enterprises/{id}/toggle-status` - Durum değiştir
- `DELETE /api/enterprises/{id}` - Şirket sil

## 📊 Veri Modeli

```json
{
  "id": "UUID4",
  "title": "Şirket Adı",
  "phone": "90XXXXXXXXXX",
  "email": "email@domain.com",
  "balance": 0.00,
  "verified": true,
  "address": "Şirket Adresi",
  "taxNumber": "1234567890",
  "taxProvince": "İl",
  "taxDistrict": "İlçe",
  "createdAt": "2024-01-01T00:00:00",
  "disabled": false
}
```

## ✨ Öne Çıkan Özellikler

- **Responsive Design**: Tüm cihazlarda mükemmel görünüm
- **Real-time Search**: Anlık şirket arama
- **Advanced Filtering**: Çoklu kriter filtreleme
- **Export Functionality**: Veri dışa aktarma
- **Bulk Operations**: Toplu işlemler
- **Audit Trail**: Değişiklik geçmişi
- **Role-based Access**: Rol tabanlı erişim kontrolü

## 🔒 Güvenlik

- Input validation
- SQL injection koruması
- CORS policy
- Rate limiting
- Error logging

## 📱 Responsive Design

- Mobile-first approach
- Tablet optimization
- Desktop enhancement
- Touch-friendly interface

## 🎯 Gelecek Özellikler

- [ ] Dashboard analytics
- [ ] Report generation
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Advanced reporting
- [ ] Integration APIs
- [ ] Mobile app

## 📄 Lisans

MIT License 
