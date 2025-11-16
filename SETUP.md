# Fasticket Setup Guide

## Adım 1: Environment Variables ✅

Environment variables zaten ayarlandı. `.env.local` dosyası oluşturuldu.

## Adım 2: Database Migration

### Supabase Dashboard'da Migration Çalıştırma

1. **Supabase Dashboard'a gidin**: https://supabase.com/dashboard
2. **Projenizi seçin**: `woepjxwiyqonuqjbdgai`
3. **SQL Editor'e gidin**: Sol menüden "SQL Editor" seçin
4. **Migration script'ini çalıştırın**:
   - `supabase/migrations/001_initial_schema.sql` dosyasının içeriğini kopyalayın
   - SQL Editor'e yapıştırın
   - "Run" butonuna tıklayın

### Migration Script İçeriği

Migration script şunları oluşturur:
- ✅ Profiles table güncellemeleri (avatar_url, bio, timestamps)
- ✅ Organizations table
- ✅ Organization_members table
- ✅ Events table
- ✅ Bookings table
- ✅ RLS policies (tüm tablolar için)
- ✅ Triggers (auto-add organizer, capacity management, booking codes)
- ✅ Indexes (performance için)

## Adım 3: Storage Bucket Oluşturma

### Avatar Uploads İçin Storage Bucket

1. **Supabase Dashboard'da Storage'a gidin**: Sol menüden "Storage" seçin
2. **Yeni bucket oluşturun**:
   - "New bucket" butonuna tıklayın
   - Bucket name: `profiles`
   - Public bucket: ✅ İşaretleyin (avatar'lar public olmalı)
   - "Create bucket" butonuna tıklayın

### Storage RLS Policies

Storage bucket oluşturulduktan sonra, RLS policies otomatik olarak ayarlanmalı. Eğer avatar upload çalışmazsa, aşağıdaki policies'leri ekleyin:

```sql
-- Storage policies for profiles bucket
-- Supabase Dashboard > Storage > profiles > Policies

-- 1. Users can upload their own avatar
CREATE POLICY "Users can upload their own avatar"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'profiles' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- 2. Users can update their own avatar
CREATE POLICY "Users can update their own avatar"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'profiles' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- 3. Users can delete their own avatar
CREATE POLICY "Users can delete their own avatar"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'profiles' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- 4. Anyone can view avatars (public bucket)
CREATE POLICY "Anyone can view avatars"
ON storage.objects FOR SELECT
USING (bucket_id = 'profiles');
```

## Adım 4: Dependencies Yükleme

```bash
npm install
```

## Adım 5: Development Server Çalıştırma

```bash
npm run dev
```

Tarayıcınızda http://localhost:3000 adresine gidin.

## Adım 6: İlk Kullanıcı Oluşturma

1. **Sign Up sayfasına gidin**: http://localhost:3000/auth/sign-up
2. **Hesap oluşturun**: Email, şifre ve isim girin
3. **Email confirmation**: Supabase'den gelen email'i onaylayın
4. **Login yapın**: http://localhost:3000/auth/login

## Adım 7: Test Etme

### Temel Test Senaryoları

1. **User Registration**: ✅ Yeni kullanıcı kaydı
2. **Profile Edit**: ✅ Profil düzenleme ve avatar upload
3. **Organization Creation**: ✅ Organizasyon oluşturma
4. **Event Creation**: ✅ Etkinlik oluşturma (draft ve published)
5. **Ticket Booking**: ✅ Bilet satın alma
6. **Booking Cancellation**: ✅ Bilet iptali
7. **Role-Based Access**: ✅ Organizer yetkileri

## Troubleshooting

### Migration Hataları

Eğer migration çalıştırırken hata alırsanız:

1. **Mevcut tabloları kontrol edin**: Supabase Dashboard > Table Editor
2. **Hata mesajını okuyun**: Hangi tablo/trigger/policy'de sorun var?
3. **Manuel düzeltme**: Gerekirse migration script'ini parça parça çalıştırın

### Storage Upload Hataları

Eğer avatar upload çalışmazsa:

1. **Bucket'ın public olduğundan emin olun**
2. **RLS policies'lerin doğru ayarlandığını kontrol edin**
3. **Browser console'da hata mesajlarını kontrol edin**

### Authentication Hataları

Eğer login/signup çalışmazsa:

1. **Environment variables'ı kontrol edin**: `.env.local` dosyası doğru mu?
2. **Supabase Auth settings**: Email confirmation gerekli mi?
3. **Redirect URLs**: Supabase Dashboard > Authentication > URL Configuration

## Önemli Notlar

1. **Email Confirmation**: Supabase'de email confirmation açık olabilir. İlk kullanıcı için email'i kontrol edin.
2. **RLS Policies**: Tüm tablolarda RLS aktif. Test ederken farklı kullanıcı rollerini deneyin.
3. **Storage**: Avatar uploads için storage bucket mutlaka oluşturulmalı.
4. **Triggers**: Database trigger'ları otomatik çalışır (organizer auto-add, capacity updates, booking codes).

## Sonraki Adımlar

1. ✅ Migration çalıştırıldı mı?
2. ✅ Storage bucket oluşturuldu mu?
3. ✅ Dependencies yüklendi mi?
4. ✅ Development server çalışıyor mu?
5. ✅ İlk kullanıcı oluşturuldu mu?
6. ✅ Test senaryoları çalışıyor mu?

## Destek

Sorun yaşarsanız:
- Migration script'ini kontrol edin
- Supabase Dashboard'da logs'ları kontrol edin
- Browser console'da hata mesajlarını kontrol edin
- RFC dokümanlarını gözden geçirin

## Başarılı Kurulum Kontrol Listesi

- [ ] Environment variables ayarlandı
- [ ] Database migration çalıştırıldı
- [ ] Storage bucket oluşturuldu
- [ ] Dependencies yüklendi
- [ ] Development server çalışıyor
- [ ] İlk kullanıcı oluşturuldu
- [ ] Profile edit çalışıyor
- [ ] Organization oluşturma çalışıyor
- [ ] Event oluşturma çalışıyor
- [ ] Ticket booking çalışıyor

Her şey hazır! 🎉

