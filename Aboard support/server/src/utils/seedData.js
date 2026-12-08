const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Profile = require('../models/Profile');
const Connection = require('../models/Connection');
const Message = require('../models/Message');
const HelpRequest = require('../models/HelpRequest');
const Experience = require('../models/Experience');
const Catalog = require('../models/Catalog');
const { connectDB, closeDB } = require('../config/db');

const seedDatabase = async () => {
  try {
    console.log('--- Starting Database Seeding ---');
    await connectDB();

    // Clear existing collections
    await Promise.all([
      User.deleteMany({}),
      Profile.deleteMany({}),
      Connection.deleteMany({}),
      Message.deleteMany({}),
      HelpRequest.deleteMany({}),
      Experience.deleteMany({}),
      Catalog.deleteMany({}),
    ]);
    console.log('Cleared existing database records.');

    const defaultPassword = await bcrypt.hash('password123', 10);
    const adminPassword = await bcrypt.hash('admin123', 10);
    const studentPassword = await bcrypt.hash('student123', 10);

    // 1. Create Admin
    const adminUser = await User.create({
      email: 'admin@abroadsupport.org',
      passwordHash: adminPassword,
      role: 'admin',
      isEmailVerified: true,
      isIdentityVerified: true,
    });
    await Profile.create({
      userId: adminUser._id,
      fullName: 'Safety Admin',
      role: 'admin',
      bio: 'Platform Trust & Safety Moderator.',
      contactPreferences: { phoneSharingPolicy: 'never' },
    });

    // 2. Create Abroad Members
    const rahulUser = await User.create({
      email: 'rahul.k@example.com',
      passwordHash: defaultPassword,
      role: 'abroad_member',
      isEmailVerified: true,
      isPhoneVerified: true,
      isUniversityVerified: true,
      isIdentityVerified: true,
    });
    const rahulProfile = await Profile.create({
      userId: rahulUser._id,
      fullName: 'Rahul K.',
      role: 'abroad_member',
      bio: 'Alumnus of TUM. Happy to guide newcomers moving to Munich with accommodation, transit tickets, and course registration.',
      indianBackground: {
        state: 'Telangana',
        district: 'Hyderabad',
        city: 'Hyderabad',
        languages: ['Telugu', 'Hindi', 'English'],
      },
      destination: {
        country: 'Germany',
        stateRegion: 'Bavaria',
        city: 'Munich',
      },
      education: {
        university: 'Technical University of Munich (TUM)',
        course: 'MSc Computer Science',
        degree: 'Masters',
        graduationYear: 2024,
      },
      career: {
        profession: 'Software Engineer',
        industry: 'Information Technology',
        careerGoal: 'Distributed Systems',
        yearsOfExperience: 3,
      },
      movedAbroadYear: '2023',
      isWillingToHelpNewcomers: true,
      helpCategories: [
        'accommodation',
        'university',
        'transport',
        'sim',
        'banking',
        'groceries',
        'indian_community',
      ],
      contactPreferences: {
        phoneSharingPolicy: 'after_connection',
        phoneNumber: '17698765432',
        phoneCountryCode: '+49',
      },
    });

    const priyaUser = await User.create({
      email: 'priya.s@example.com',
      passwordHash: defaultPassword,
      role: 'abroad_member',
      isEmailVerified: true,
      isUniversityVerified: true,
    });
    await Profile.create({
      userId: priyaUser._id,
      fullName: 'Priya Sharma',
      role: 'abroad_member',
      bio: 'Living in Toronto since 2022. Happy to guide on winter prep, TTC transit, and student housing near Seneca.',
      indianBackground: {
        state: 'Punjab',
        district: 'Amritsar',
        city: 'Amritsar',
        languages: ['Punjabi', 'Hindi', 'English'],
      },
      destination: {
        country: 'Canada',
        stateRegion: 'Ontario',
        city: 'Toronto',
      },
      education: {
        university: 'Seneca Polytechnic',
        course: 'Project Management',
        degree: 'Postgraduate Diploma',
        graduationYear: 2023,
      },
      career: {
        profession: 'Operations Coordinator',
        industry: 'Logistics',
        careerGoal: 'Supply Chain Management',
        yearsOfExperience: 2,
      },
      movedAbroadYear: '2022',
      isWillingToHelpNewcomers: true,
      helpCategories: ['accommodation', 'sim', 'banking', 'part_time', 'groceries'],
      contactPreferences: {
        phoneSharingPolicy: 'on_request',
        phoneNumber: '6471239876',
        phoneCountryCode: '+1',
      },
    });

    const ananyaUser = await User.create({
      email: 'ananya.r@example.com',
      passwordHash: defaultPassword,
      role: 'abroad_member',
      isEmailVerified: true,
      isUniversityVerified: true,
    });
    await Profile.create({
      userId: ananyaUser._id,
      fullName: 'Ananya Reddy',
      role: 'abroad_member',
      bio: 'Data Analyst based in Dublin. Passionate about helping fellow Telugu students navigating Ireland.',
      indianBackground: {
        state: 'Telangana',
        district: 'Warangal',
        city: 'Warangal',
        languages: ['Telugu', 'English'],
      },
      destination: {
        country: 'Ireland',
        stateRegion: 'Leinster',
        city: 'Dublin',
      },
      education: {
        university: 'Trinity College Dublin',
        course: 'MSc Data Analytics',
        degree: 'Masters',
        graduationYear: 2024,
      },
      career: {
        profession: 'Data Analyst',
        industry: 'FinTech',
        careerGoal: 'Machine Learning',
        yearsOfExperience: 2,
      },
      movedAbroadYear: '2023',
      isWillingToHelpNewcomers: true,
      helpCategories: ['accommodation', 'university', 'banking', 'part_time'],
      contactPreferences: {
        phoneSharingPolicy: 'never',
      },
    });

    const kiranUser = await User.create({
      email: 'kiran.v@example.com',
      passwordHash: defaultPassword,
      role: 'abroad_member',
      isEmailVerified: true,
      isIdentityVerified: true,
    });
    await Profile.create({
      userId: kiranUser._id,
      fullName: 'Kiran Verma',
      role: 'abroad_member',
      bio: 'Frontend Engineer in Berlin. Moved from Hyderabad in 2023. Reach out if you want tips on German health insurance and tech meetups.',
      indianBackground: {
        state: 'Telangana',
        district: 'Hyderabad',
        city: 'Hyderabad',
        languages: ['Telugu', 'Hindi', 'English'],
      },
      destination: {
        country: 'Germany',
        stateRegion: 'Berlin',
        city: 'Berlin',
      },
      education: {
        university: 'TU Berlin',
        course: 'MSc Computer Science',
        degree: 'Masters',
        graduationYear: 2024,
      },
      career: {
        profession: 'Frontend Developer',
        industry: 'Technology',
        careerGoal: 'Software Architecture',
        yearsOfExperience: 3,
      },
      movedAbroadYear: '2023',
      isWillingToHelpNewcomers: true,
      helpCategories: ['transport', 'sim', 'banking', 'indian_community', 'general_guidance'],
      contactPreferences: {
        phoneSharingPolicy: 'on_request',
        phoneNumber: '15212345678',
        phoneCountryCode: '+49',
      },
    });

    // 3. Create Student (Aspirant) Persona
    const studentUser = await User.create({
      email: 'student@abroadsupport.org',
      passwordHash: studentPassword,
      role: 'student',
      isEmailVerified: true,
      isPhoneVerified: true,
    });
    const studentProfile = await Profile.create({
      userId: studentUser._id,
      fullName: 'Aditya Rao',
      role: 'student',
      bio: 'Upcoming MSc Computer Science student at TUM Munich for Winter Semester. Looking to connect with seniors and fellow Telugu students in Munich!',
      indianBackground: {
        state: 'Telangana',
        district: 'Hyderabad',
        city: 'Hyderabad',
        languages: ['Telugu', 'Hindi', 'English'],
      },
      destination: {
        country: 'Germany',
        stateRegion: 'Bavaria',
        city: 'Munich',
      },
      education: {
        university: 'Technical University of Munich (TUM)',
        course: 'MSc Computer Science',
        degree: 'Masters',
      },
      career: {
        careerGoal: 'Software Engineering',
      },
      contactPreferences: {
        phoneSharingPolicy: 'never',
        phoneNumber: '9876543210',
        phoneCountryCode: '+91',
      },
    });

    // 4. Create an Accepted Connection & Chat History between Aditya (Student) and Rahul (Abroad Member)
    const conn = await Connection.create({
      requesterId: studentUser._id,
      recipientId: rahulUser._id,
      status: 'accepted',
      note: 'Hi Rahul! I saw you are from Hyderabad and currently at TUM. Would love guidance on Munich housing.',
      phoneSharedByRecipient: true, // Rahul has agreed to share contact
    });

    const conversationId = [studentUser._id.toString(), rahulUser._id.toString()].sort().join('_');
    await Message.create([
      {
        conversationId,
        senderId: studentUser._id,
        recipientId: rahulUser._id,
        text: 'Namaste Rahul Anna! Thank you for accepting my connection request. I am coming from Hyderabad for TUM CS.',
        createdAt: new Date(Date.now() - 3600000 * 2),
      },
      {
        conversationId,
        senderId: rahulUser._id,
        recipientId: studentUser._id,
        text: 'Hello Aditya! Congratulations on your TUM admission. Happy to help. Have you started looking for WG accommodation or student dorms yet?',
        createdAt: new Date(Date.now() - 3600000),
      },
      {
        conversationId,
        senderId: studentUser._id,
        recipientId: rahulUser._id,
        text: 'I applied for Studentenwerk dorms, but they have a long waitlist. What platforms would you recommend for WG search?',
        createdAt: new Date(Date.now() - 1800000),
      },
      {
        conversationId,
        senderId: rahulUser._id,
        recipientId: studentUser._id,
        text: 'WG-Gesucht is the primary portal. Write messages in German using DeepL if needed. Also I shared my WhatsApp number here if you need quick emergency checks!',
        createdAt: new Date(Date.now() - 900000),
      },
    ]);

    // 5. Create Pending Incoming Request for Student from Kiran Verma
    await Connection.create({
      requesterId: kiranUser._id,
      recipientId: studentUser._id,
      status: 'pending',
      note: 'Hey Aditya! Saw your profile moving to Germany from Hyderabad. Let me know if you ever visit Berlin!',
    });

    // 6. Create Help Requests
    const helpReq = await HelpRequest.create({
      creatorId: studentUser._id,
      title: 'Guidance needed on finding WG accommodation in Munich (Winter Intake)',
      category: 'accommodation',
      destinationCountry: 'Germany',
      destinationCity: 'Munich',
      description:
        "Hello everyone! I am arriving in Munich this October for MSc Computer Science at TUM. I am looking for safe shared accommodation (WG) near Garching or central Munich. Would really appreciate tips on avoiding scams and drafting a good WG-Gesucht profile.",
      status: 'responded',
      responses: [
        {
          responderId: rahulUser._id,
          message:
            'Hi Aditya! Never send deposit money before viewing or having a signed Mietvertrag (rental contract). Check the TUM accommodation Facebook group and WG-Gesucht daily.',
          createdAt: new Date(Date.now() - 7200000),
        },
      ],
    });

    await HelpRequest.create({
      creatorId: studentUser._id,
      title: 'Best SIM card options with good roaming & bank account activation tips',
      category: 'sim',
      destinationCountry: 'Germany',
      destinationCity: 'Munich',
      description:
        'What prepaid SIM card works best right upon arrival at Munich airport? Also looking for advice between N26 and Sparkasse for student accounts.',
      status: 'open',
    });

    // 7. Create Experience Stories
    await Experience.create([
      {
        authorId: rahulUser._id,
        title: 'My First 30 Days in Munich: Housing, City Registration (Anmeldung) and Transit',
        destinationCountry: 'Germany',
        destinationCity: 'Munich',
        university: 'Technical University of Munich (TUM)',
        course: 'MSc Computer Science',
        tags: ['Germany', 'Munich', 'Anmeldung', 'Accommodation', 'StudentLife'],
        content: `Moving from Hyderabad to Munich was exciting but definitely overwhelming during the first two weeks. Here is a breakdown of what I learned:

1. **City Registration (KVR Anmeldung):** You cannot open a traditional bank account or receive your tax ID without this. Book an appointment online on the Stadt München portal weeks before your flight.
2. **Finding a WG:** Never pay any deposit in cash or via Western Union without seeing the contract and apartment. Watch out for fake landlords claiming to be 'out of town'.
3. **Public Transit:** Get the Deutschlandticket (or student concession ticket) for €29/month. It covers all regional trains, U-Bahn, S-Bahn, trams, and buses.
4. **Indian Groceries:** Kohinoor and Bharat Asian Market in central Munich have all spices, lentils, and basmati rice.

*Disclaimer: This is based on my personal experience in 2023. City rules and prices may vary.*`,
        likes: [studentUser._id],
      },
      {
        authorId: priyaUser._id,
        title: 'Navigating Winter & Part-Time Jobs in Toronto as an Indian Student',
        destinationCountry: 'Canada',
        destinationCity: 'Toronto',
        university: 'Seneca Polytechnic',
        course: 'Project Management',
        tags: ['Canada', 'Toronto', 'Winter', 'PartTime', 'Jobs'],
        content: `Coming from Punjab to Toronto, winter was a shock! Invest in a good windproof winter parka (rated -20°C) and waterproof boots with solid traction.

Regarding part-time jobs:
- Ensure you have your SIN (Social Insurance Number) from Service Canada right after arrival.
- Build your Canadian-style resume (1-2 pages, no photo, no marital status).
- On-campus jobs at Seneca library and bookstores are the most flexible for course schedules.`,
        likes: [rahulUser._id, studentUser._id],
      },
      {
        authorId: ananyaUser._id,
        title: 'Moving from Warangal to Dublin: What to Pack and What to Leave Behind',
        destinationCountry: 'Ireland',
        destinationCity: 'Dublin',
        university: 'Trinity College Dublin',
        course: 'MSc Data Analytics',
        tags: ['Ireland', 'Dublin', 'PackingList', 'TeluguCommunity'],
        content: `Top lessons from my move to Dublin:
1. Don't overload bags with utensils. Dunnes Stores, IKEA, and local charity shops have affordable cookware.
2. Bring authentic Indian spice mixes and home masalas in sealed packets.
3. Bring standard Indian-to-UK plug adapters (3-pin Type G is used in Ireland).
4. Accommodation in Dublin is tight—start your search on Daft.ie early and join verified Indian student groups.`,
        likes: [studentUser._id],
      },
    ]);

    // 8. Seed Standard Catalogs
    const states = [
      'Telangana',
      'Andhra Pradesh',
      'Karnataka',
      'Maharashtra',
      'Punjab',
      'Tamil Nadu',
      'Kerala',
      'Gujarat',
      'Delhi',
      'Uttar Pradesh',
      'West Bengal',
    ];
    for (const st of states) {
      await Catalog.create({ type: 'indian_state', name: st });
    }

    const countries = [
      { name: 'Germany', cities: ['Munich', 'Berlin', 'Frankfurt', 'Stuttgart', 'Hamburg', 'Aachen'] },
      { name: 'Canada', cities: ['Toronto', 'Vancouver', 'Montreal', 'Waterloo', 'Ottawa'] },
      { name: 'United Kingdom', cities: ['London', 'Manchester', 'Birmingham', 'Edinburgh', 'Glasgow'] },
      { name: 'United States', cities: ['New York', 'San Francisco', 'Dallas', 'Boston', 'Seattle'] },
      { name: 'Ireland', cities: ['Dublin', 'Cork', 'Galway', 'Limerick'] },
      { name: 'Australia', cities: ['Melbourne', 'Sydney', 'Brisbane', 'Perth'] },
    ];

    for (const c of countries) {
      await Catalog.create({ type: 'country', name: c.name });
      for (const city of c.cities) {
        await Catalog.create({ type: 'city', name: city, parent: c.name });
      }
    }

    const universities = [
      { name: 'Technical University of Munich (TUM)', country: 'Germany' },
      { name: 'Ludwig Maximilian University of Munich (LMU)', country: 'Germany' },
      { name: 'TU Berlin', country: 'Germany' },
      { name: 'RWTH Aachen University', country: 'Germany' },
      { name: 'University of Toronto', country: 'Canada' },
      { name: 'Seneca Polytechnic', country: 'Canada' },
      { name: 'University of Waterloo', country: 'Canada' },
      { name: 'King’s College London', country: 'United Kingdom' },
      { name: 'Imperial College London', country: 'United Kingdom' },
      { name: 'Trinity College Dublin', country: 'Ireland' },
      { name: 'University College Dublin (UCD)', country: 'Ireland' },
    ];

    for (const u of universities) {
      await Catalog.create({ type: 'university', name: u.name, parent: u.country });
    }

    console.log('✅ Seed Data successfully initialized with:');
    console.log(' - Admin: admin@abroadsupport.org (pass: admin123)');
    console.log(' - Student: student@abroadsupport.org (pass: student123)');
    console.log(' - Abroad Member: rahul.k@example.com (pass: password123)');
    console.log(' - Abroad Member: priya.s@example.com (pass: password123)');
    console.log(' - Abroad Member: ananya.r@example.com (pass: password123)');
    console.log(' - Abroad Member: kiran.v@example.com (pass: password123)');
    console.log(' - Connections, direct messages, help requests, experience stories, and catalog records.');

    return true;
  } catch (err) {
    console.error('Error seeding database:', err);
    throw err;
  }
};

// Allow direct CLI execution: `node src/utils/seedData.js`
if (require.main === module) {
  seedDatabase()
    .then(async () => {
      await closeDB();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error(err);
      await closeDB();
      process.exit(1);
    });
}

module.exports = { seedDatabase };
