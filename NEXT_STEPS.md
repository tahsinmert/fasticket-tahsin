# 🚀 Sonraki Adımlar - Hızlı Başlangıç

Migration başarıyla tamamlandı! Şimdi projeyi çalıştırmak için şu adımları izleyin:

## ✅ 1. Storage Bucket Oluşturma (ÖNEMLİ!)

Avatar uploads için storage bucket oluşturmanız gerekiyor:

1. **Supabase Dashboard'a gidin**: https://supabase.com/dashboard
2. **Projenizi seçin**
3. **Storage** menüsüne gidin (sol menüden)
4. **"New bucket"** butonuna tıklayın
5. **Bucket bilgileri**:
   - Name: `profiles`
   - Public bucket: ✅ **İşaretleyin** (avatar'lar herkese açık olmalı)
6. **"Create bucket"** butonuna tıklayın

### Storage RLS Policies (Otomatik veya Manuel)

Bucket oluşturulduktan sonra, eğer avatar upload çalışmazsa, Supabase Dashboard > Storage > profiles > Policies bölümünden şu policy'leri ekleyin:

```sql
-- Users can upload their own avatar
CREATE POLICY "Users can upload their own avatar"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'profiles' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Users can update their own avatar
CREATE POLICY "Users can update their own avatar"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'profiles' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Users can delete their own avatar
CREATE POLICY "Users can delete their own avatar"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'profiles' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Anyone can view avatars (public bucket)
CREATE POLICY "Anyone can view avatars"
ON storage.objects FOR SELECT
USING (bucket_id = 'profiles');
```

## ✅ 2. Dependencies Kontrolü

Dependencies zaten yüklenmiş görünüyor, ama güncel olup olmadığını kontrol edin:

```bash
npm install
```

## ✅ 3. Development Server'ı Başlatma

```bash
npm run dev
```

Tarayıcınızda **http://localhost:3000** adresine gidin.

## ✅ 4. İlk Kullanıcı Oluşturma

1. **Sign Up sayfasına gidin**: http://localhost:3000/auth/sign-up
2. **Hesap oluşturun**: Email, şifre ve isim girin
3. **Email confirmation**: 
   - Supabase'den gelen email'i kontrol edin
   - Email confirmation linkine tıklayın
   - VEYA Supabase Dashboard > Authentication > Users bölümünden email'i manuel onaylayın
4. **Login yapın**: http://localhost:3000/auth/login

## ✅ 5. Test Senaryoları

### Temel Testler:

1. **✅ Profile Edit**: 
   - Profil sayfasına gidin
   - Profil bilgilerini düzenleyin
   - Avatar yükleyin

2. **✅ Organization Creation**: 
   - "Create Organization" butonuna tıklayın
   - Organizasyon oluşturun

3. **✅ Event Creation**: 
   - Organizasyon yönetim sayfasına gidin
   - "Events" tab'ına gidin
   - Yeni etkinlik oluşturun (draft ve published)

4. **✅ Ticket Booking**: 
   - Ana sayfadaki etkinliklere tıklayın
   - Bilet satın alın

5. **✅ Booking Cancellation**: 
   - "My Tickets" sayfasına gidin
   - Booking'i iptal edin

## 🔍 Kontrol Listesi

- [ ] Storage bucket (`profiles`) oluşturuldu mu?
- [ ] Storage RLS policies eklendi mi?
- [ ] `npm install` çalıştırıldı mı?
- [ ] `npm run dev` çalıştırıldı mı?
- [ ] İlk kullanıcı oluşturuldu mu?
- [ ] Email confirmation yapıldı mı?
- [ ] Profile edit çalışıyor mu?
- [ ] Organization oluşturma çalışıyor mu?
- [ ] Event oluşturma çalışıyor mu?
- [ ] Ticket booking çalışıyor mu?

## 🐛 Sorun Giderme

### Storage Upload Çalışmıyorsa:
- Bucket'ın **public** olduğundan emin olun
- Storage RLS policies'lerin doğru ayarlandığını kontrol edin
- Browser console'da hata mesajlarını kontrol edin

### Authentication Çalışmıyorsa:
- `.env.local` dosyasının doğru olduğundan emin olun
- Supabase Dashboard > Authentication > URL Configuration'da redirect URL'leri kontrol edin
- Email confirmation gerekli mi? Supabase Dashboard > Authentication > Settings'ten kontrol edin

### Migration Hataları:
- Supabase Dashboard > Table Editor'den tabloların oluşturulduğunu kontrol edin
- Migration script'ini tekrar çalıştırmayı deneyin (idempotent, güvenli)

## 🎉 Başarılı!

Her şey çalışıyorsa, projeniz hazır! Artık:
- Kullanıcılar kayıt olabilir
- Organizasyonlar oluşturabilir
- Etkinlikler düzenleyebilir
- Bilet satın alabilir
- Booking'leri iptal edebilir

Herhangi bir sorun yaşarsanız, hata mesajlarını paylaşın!

