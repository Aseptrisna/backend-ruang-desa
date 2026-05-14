import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User } from '../../database/schemas/user.schema';
import { Citizen } from '../../database/schemas/citizen.schema';
import { Letter } from '../../database/schemas/letter.schema';
import { Complaint } from '../../database/schemas/complaint.schema';
import { VillageFinance } from '../../database/schemas/village-finance.schema';
import { CitizenBill } from '../../database/schemas/citizen-bill.schema';
import { Business } from '../../database/schemas/business.schema';
import { Product } from '../../database/schemas/product.schema';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Citizen.name) private citizenModel: Model<Citizen>,
    @InjectModel(Letter.name) private letterModel: Model<Letter>,
    @InjectModel(Complaint.name) private complaintModel: Model<Complaint>,
    @InjectModel(VillageFinance.name) private financeModel: Model<VillageFinance>,
    @InjectModel(CitizenBill.name) private billModel: Model<CitizenBill>,
    @InjectModel(Business.name) private businessModel: Model<Business>,
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  async seedAll() {
    console.log('🗑️  Clearing old data...');
    await this.userModel.deleteMany({});
    await this.citizenModel.deleteMany({});
    await this.letterModel.deleteMany({});
    await this.complaintModel.deleteMany({});
    await this.financeModel.deleteMany({});
    await this.billModel.deleteMany({});
    await this.businessModel.deleteMany({});
    await this.productModel.deleteMany({});

    console.log('👤 Seeding users...');
    const users = await this.seedUsers();

    console.log('🧑‍🤝‍🧑 Seeding citizens...');
    const citizens = await this.seedCitizens();

    console.log('📄 Seeding letters...');
    await this.seedLetters(users, citizens);

    console.log('📢 Seeding complaints...');
    await this.seedComplaints(users);

    console.log('💰 Seeding finance records...');
    await this.seedFinance(users);

    console.log('🧾 Seeding bills...');
    await this.seedBills(citizens);

    console.log('🏪 Seeding businesses...');
    const businesses = await this.seedBusinesses(users);

    console.log('📦 Seeding products...');
    await this.seedProducts(businesses);

    return { message: 'Seed data created successfully' };
  }

  private async seedUsers() {
    const hashedPassword = await bcrypt.hash('password123', 10);

    const usersData = [
      {
        email: 'superadmin@ruangdesa.com',
        password: hashedPassword,
        fullName: 'Super Admin',
        role: 'super_admin',
        phoneNumber: '08123456789',
        isActive: true,
        isEmailVerified: true,
      },
      {
        email: 'admin@ruangdesa.com',
        password: hashedPassword,
        fullName: 'Kepala Desa Sukamaju',
        role: 'kepala_desa',
        phoneNumber: '08123456790',
        isActive: true,
        isEmailVerified: true,
      },
      {
        email: 'staff@ruangdesa.com',
        password: hashedPassword,
        fullName: 'Staff Desa Sukamaju',
        role: 'staff_desa',
        phoneNumber: '08123456791',
        isActive: true,
        isEmailVerified: true,
      },
      {
        email: 'rtrw@ruangdesa.com',
        password: hashedPassword,
        fullName: 'Pak RT 01/01',
        role: 'rt_rw',
        phoneNumber: '08123456792',
        isActive: true,
        isEmailVerified: true,
      },
      {
        email: 'warga1@ruangdesa.com',
        password: hashedPassword,
        fullName: 'Budi Santoso',
        role: 'warga',
        phoneNumber: '08123456793',
        isActive: true,
        isEmailVerified: true,
      },
      {
        email: 'umkm@ruangdesa.com',
        password: hashedPassword,
        fullName: 'Siti Nurhaliza',
        role: 'pelaku_umkm',
        phoneNumber: '08123456794',
        isActive: true,
        isEmailVerified: true,
      },
      {
        email: 'pembeli@ruangdesa.com',
        password: hashedPassword,
        fullName: 'Ahmad Wijaya',
        role: 'pembeli',
        phoneNumber: '08123456795',
        isActive: true,
        isEmailVerified: true,
      },
    ];

    const inserted = await this.userModel.insertMany(usersData);
    console.log(`   ✓ ${inserted.length} users created`);

    // Return map by role for easy reference
    const userMap: Record<string, Types.ObjectId> = {};
    inserted.forEach((u: any) => { userMap[u.role] = u._id; });
    return userMap;
  }

  private async seedCitizens() {
    const citizensData = [
      {
        nik: '3201012005800001',
        fullName: 'Budi Santoso',
        birthPlace: 'Bandung',
        birthDate: new Date('1980-01-20'),
        gender: 'L',
        religion: 'Islam',
        occupation: 'Petani',
        maritalStatus: 'kawin',
        address: 'Jl. Merdeka No. 12',
        rtNumber: '001',
        rwNumber: '001',
        status: 'aktif',
      },
      {
        nik: '3201012000700002',
        fullName: 'Siti Nurhaliza',
        birthPlace: 'Bandung',
        birthDate: new Date('1990-06-15'),
        gender: 'P',
        religion: 'Islam',
        occupation: 'Pedagang',
        maritalStatus: 'kawin',
        address: 'Jl. Gatot Subroto No. 5',
        rtNumber: '002',
        rwNumber: '001',
        status: 'aktif',
      },
      {
        nik: '3201012003800003',
        fullName: 'Ahmad Wijaya',
        birthPlace: 'Jakarta',
        birthDate: new Date('1985-03-10'),
        gender: 'L',
        religion: 'Islam',
        occupation: 'Karyawan Swasta',
        maritalStatus: 'belum kawin',
        address: 'Jl. Ahmad Yani No. 20',
        rtNumber: '001',
        rwNumber: '002',
        status: 'aktif',
      },
      {
        nik: '3201011998700004',
        fullName: 'Rina Wijaya',
        birthPlace: 'Sumedang',
        birthDate: new Date('1992-09-05'),
        gender: 'P',
        religion: 'Islam',
        occupation: 'Ibu Rumah Tangga',
        maritalStatus: 'kawin',
        address: 'Jl. Sudirman No. 15',
        rtNumber: '003',
        rwNumber: '001',
        status: 'aktif',
      },
      {
        nik: '3201011995800005',
        fullName: 'Hendra Gunawan',
        birthPlace: 'Cirebon',
        birthDate: new Date('1975-12-22'),
        gender: 'L',
        religion: 'Islam',
        occupation: 'Guru',
        maritalStatus: 'kawin',
        address: 'Jl. Pendidikan No. 8',
        rtNumber: '002',
        rwNumber: '002',
        status: 'aktif',
      },
    ];

    const inserted = await this.citizenModel.insertMany(citizensData);
    console.log(`   ✓ ${inserted.length} citizens created`);
    return inserted as any[];
  }

  private async seedLetters(users: Record<string, Types.ObjectId>, citizens: any[]) {
    const lettersData = [
      {
        letterNumber: 'SKD/001/V/2026',
        letterType: 'domisili',
        citizenId: citizens[0]._id,
        purpose: 'Keperluan pendaftaran sekolah',
        status: 'issued',
        requestedBy: users['warga'],
        approvedBy: users['kepala_desa'],
        approvedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        issuedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      },
      {
        letterNumber: 'SKTM/002/V/2026',
        letterType: 'tidak_mampu',
        citizenId: citizens[1]._id,
        purpose: 'Untuk mengajukan bantuan sosial',
        status: 'pending',
        requestedBy: users['warga'],
      },
      {
        letterNumber: 'SIU/003/V/2026',
        letterType: 'usaha',
        citizenId: citizens[2]._id,
        purpose: 'Membuka toko kelontong',
        status: 'approved',
        requestedBy: users['pelaku_umkm'],
        approvedBy: users['kepala_desa'],
        approvedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
    ];

    const inserted = await this.letterModel.insertMany(lettersData);
    console.log(`   ✓ ${inserted.length} letters created`);
  }

  private async seedComplaints(users: Record<string, Types.ObjectId>) {
    const complaintsData = [
      {
        title: 'Jalan Rusak di Jl. Pendidikan',
        description: 'Ada lubang besar yang membahayakan pengendara kendaraan bermotor dan pejalan kaki',
        category: 'infrastruktur',
        priority: 'tinggi',
        reportedBy: users['warga'],
        location: 'Jl. Pendidikan, RT 002/002',
        status: 'baru',
      },
      {
        title: 'Gangguan Aliran Air Bersih',
        description: 'Warga RT 001 tidak mendapatkan air bersih selama 2 hari terakhir',
        category: 'layanan',
        priority: 'urgent',
        reportedBy: users['rt_rw'],
        location: 'RT 001/001',
        status: 'sedang_diproses',
        assignedTo: users['staff_desa'],
      },
      {
        title: 'Kebisingan Malam Hari',
        description: 'Ada hajatan yang mengganggu ketenangan warga hingga larut malam selama seminggu',
        category: 'keamanan',
        priority: 'sedang',
        reportedBy: users['warga'],
        location: 'Jl. Gatot Subroto No. 10',
        status: 'selesai',
        resolvedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        resolutionNotes: 'Sudah dilakukan mediasi dan pihak penyelenggara setuju untuk membatasi waktu acara',
      },
    ];

    const inserted = await this.complaintModel.insertMany(complaintsData);
    console.log(`   ✓ ${inserted.length} complaints created`);
  }

  private async seedFinance(users: Record<string, Types.ObjectId>) {
    const financeData = [
      {
        year: 2026,
        type: 'pendapatan',
        category: 'Pajak Pertanian',
        amount: 50000000,
        description: 'Penerimaan pajak pertanian bulan Mei 2026',
        status: 'realisasi',
        createdBy: users['kepala_desa'],
        transactionDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        referenceNumber: 'PAJ/2026/001',
      },
      {
        year: 2026,
        type: 'pendapatan',
        category: 'Dana Transfer Pusat',
        amount: 500000000,
        description: 'Dana Desa Triwulan I Tahun 2026',
        status: 'realisasi',
        createdBy: users['kepala_desa'],
        transactionDate: new Date(Date.now() - 140 * 24 * 60 * 60 * 1000),
        referenceNumber: 'DD/2026/TW1',
      },
      {
        year: 2026,
        type: 'pengeluaran',
        category: 'Pembangunan Infrastruktur',
        amount: 150000000,
        description: 'Pembangunan dan perbaikan jalan desa sepanjang 500m',
        status: 'terencana',
        createdBy: users['kepala_desa'],
        transactionDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
        referenceNumber: 'INF/2026/001',
      },
    ];

    const inserted = await this.financeModel.insertMany(financeData);
    console.log(`   ✓ ${inserted.length} finance records created`);
  }

  private async seedBills(citizens: any[]) {
    const billsData = [
      {
        citizenId: citizens[0]._id,
        billNumber: 'TAGIHAN/2026/001',
        feeType: 'kebersihan',
        amount: 30000,
        dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        paymentStatus: 'lunas',
        paidAmount: 30000,
        paidDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        month: 4,
        year: 2026,
        paymentHistory: [
          { date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), amount: 30000, method: 'cash' },
        ],
      },
      {
        citizenId: citizens[1]._id,
        billNumber: 'TAGIHAN/2026/002',
        feeType: 'keamanan',
        amount: 50000,
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        paymentStatus: 'belum_bayar',
        month: 5,
        year: 2026,
        paymentHistory: [],
      },
      {
        citizenId: citizens[2]._id,
        billNumber: 'TAGIHAN/2026/003',
        feeType: 'sosial',
        amount: 25000,
        dueDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
        paymentStatus: 'belum_bayar',
        lateFeePercentage: 10,
        lateFee: 2500,
        month: 4,
        year: 2026,
        paymentHistory: [],
        notes: 'Terlambat - sudah diberikan teguran',
      },
    ];

    const inserted = await this.billModel.insertMany(billsData);
    console.log(`   ✓ ${inserted.length} bills created`);
  }

  private async seedBusinesses(users: Record<string, Types.ObjectId>) {
    const businessesData = [
      {
        businessName: 'Warung Makan "Asik"',
        ownerId: users['pelaku_umkm'],
        category: 'kuliner',
        description: 'Warung makan dengan menu nasi kuning, soto ayam, dan aneka gorengan',
        location: 'Jl. Gatot Subroto No. 5, RT 002/001',
        whatsapp: '08123456794',
        verificationStatus: 'verified',
        verifiedBy: users['kepala_desa'],
        verifiedAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
        followers: 78,
        isActive: true,
      },
      {
        businessName: 'Kerajinan Tangan "Khas Lokal"',
        ownerId: users['warga'],
        category: 'kerajinan',
        description: 'Produksi kerajinan tangan dari bahan daur ulang dan alam sekitar',
        location: 'Jl. Sudirman No. 15, RT 003/001',
        whatsapp: '08123456796',
        verificationStatus: 'verified',
        verifiedBy: users['kepala_desa'],
        verifiedAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
        followers: 45,
        isActive: true,
      },
      {
        businessName: 'Tani Segar',
        ownerId: users['rt_rw'],
        category: 'pertanian',
        description: 'Hasil pertanian segar langsung dari ladang: sayur, buah, dan telur kampung',
        location: 'Jl. Merdeka No. 1, RT 001/001',
        whatsapp: '08123456792',
        verificationStatus: 'pending',
        followers: 12,
        isActive: true,
      },
    ];

    const inserted = await this.businessModel.insertMany(businessesData);
    console.log(`   ✓ ${inserted.length} businesses created`);
    return inserted as any[];
  }

  private async seedProducts(businesses: any[]) {
    const productsData = [
      {
        productName: 'Nasi Kuning Komplit',
        businessId: businesses[0]._id,
        description: 'Nasi kuning dengan lauk komplit: ayam goreng, tempe, tahu, dan sambal',
        price: 15000,
        stock: 50,
        status: 'aktif',
        rating: 4.5,
        salesCount: 120,
        images: ['nasi-kuning.jpg'],
        tags: ['makanan', 'nasi', 'halal'],
      },
      {
        productName: 'Soto Ayam Kampung',
        businessId: businesses[0]._id,
        description: 'Soto ayam kampung hangat dengan bumbu tradisional, dilengkapi lontong dan emping',
        price: 18000,
        stock: 30,
        status: 'aktif',
        rating: 4.7,
        salesCount: 95,
        images: ['soto-ayam.jpg'],
        tags: ['makanan', 'sup', 'halal'],
      },
      {
        productName: 'Tas Anyaman Pandan',
        businessId: businesses[1]._id,
        description: 'Tas tangan handmade dari anyaman daun pandan pilihan, kuat dan elegan',
        price: 75000,
        stock: 15,
        status: 'aktif',
        rating: 4.3,
        salesCount: 28,
        images: ['tas-anyaman.jpg'],
        tags: ['kerajinan', 'tas', 'lokal', 'handmade'],
      },
      {
        productName: 'Telur Ayam Kampung (1 Kodi)',
        businessId: businesses[2]._id,
        description: 'Telur ayam kampung segar, dipanen langsung dari peternakan bebas kandang',
        price: 50000,
        stock: 100,
        status: 'aktif',
        rating: 4.8,
        salesCount: 250,
        images: ['telur-kampung.jpg'],
        tags: ['telur', 'segar', 'organik', 'lokal'],
      },
    ];

    const inserted = await this.productModel.insertMany(productsData);
    console.log(`   ✓ ${inserted.length} products created`);
  }
}
