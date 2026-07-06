// Central mock data for the temple website. In a real deployment this
// would come from Lovable Cloud; for now it's static so villagers can
// preview real-looking content.

export const TEMPLE = {
  name: "Shree Mahadev Mandir",
  village: "Rampur Village",
  tagline: "Serving devotees since 1952",
  address: "Main Road, Rampur Village, Tal. Karjat, Dist. Raigad — 410201",
  phone: "+91 98765 43210",
  email: "shreemahadevmandir@village.in",
  mapUrl:
    "https://maps.google.com/maps?q=19.596026,73.063481&z=18&output=embed",
};

export const varganiSummary = {
  totalFamilies: 248,
  totalCollection: 342500,
  pendingCollection: 47500,
};

export const varganiRecords = [
  { family: "Sharma Kutumb", city: "Rampur", amount: 1500, date: "2025-05-12", status: "Paid" },
  { family: "Patil Kutumb", city: "Pune", amount: 1500, date: "2025-05-15", status: "Paid" },
  { family: "Deshmukh Kutumb", city: "Mumbai", amount: 0, date: "—", status: "Pending" },
  { family: "Joshi Kutumb", city: "Rampur", amount: 2100, date: "2025-05-18", status: "Paid" },
  { family: "Kulkarni Kutumb", city: "Thane", amount: 1500, date: "2025-05-20", status: "Paid" },
  { family: "More Kutumb", city: "Navi Mumbai", amount: 0, date: "—", status: "Pending" },
  { family: "Jadhav Kutumb", city: "Rampur", amount: 1500, date: "2025-05-22", status: "Paid" },
  { family: "Salunke Kutumb", city: "Kalyan", amount: 1500, date: "2025-05-25", status: "Paid" },
] as const;

export const donationSummary = {
  totalDonations: 186200,
  totalDonors: 62,
};

export const donationRecords = [
  { donor: "Ramesh Sharma", city: "Mumbai", amount: 11000, purpose: "Annual Mahotsav", date: "2025-04-02" },
  { donor: "Sunita Patil", city: "Pune", amount: 5100, purpose: "Deva Batti", date: "2025-04-14" },
  { donor: "Anil Deshmukh", city: "Thane", amount: 21000, purpose: "Temple Renovation", date: "2025-04-20" },
  { donor: "Meera Joshi", city: "Navi Mumbai", amount: 2500, purpose: "Prasad Fund", date: "2025-05-01" },
  { donor: "Vikram Kulkarni", city: "Nashik", amount: 15000, purpose: "Annadanam", date: "2025-05-08" },
  { donor: "Anonymous Devotee", city: "Unknown", amount: 51000, purpose: "General Fund", date: "2025-05-11" },
] as const;

export const devaBattiSummary = {
  currentStock: "42 L Oil, 320 Wicks",
  monthlyUsage: "18 L Oil, 240 Wicks",
};

export const devaBattiRecords = [
  { item: "Til Oil (तेल)", qty: "20 L", date: "2025-05-02" },
  { item: "Cotton Wicks (वात)", qty: "500 pcs", date: "2025-05-02" },
  { item: "Camphor (कापूर)", qty: "1 kg", date: "2025-05-06" },
  { item: "Agarbatti (अगरबत्ती)", qty: "10 packs", date: "2025-05-10" },
  { item: "Til Oil (तेल)", qty: "20 L", date: "2025-05-20" },
] as const;

export const electricitySummary = {
  currentMonthBill: 3450,
  status: "Paid",
};

export const electricityRecords = [
  { month: "January 2025", amount: 3120, date: "2025-02-05", status: "Paid", billUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { month: "February 2025", amount: 2980, date: "2025-03-04", status: "Paid", billUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { month: "March 2025", amount: 3540, date: "2025-04-06", status: "Paid", billUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { month: "April 2025", amount: 3680, date: "2025-05-05", status: "Paid", billUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { month: "May 2025", amount: 3450, date: "2025-06-04", status: "Paid", billUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
  { month: "June 2025", amount: 3720, date: "—", status: "Pending", billUrl: "" },
] as const;

export const expensesSummary = {
  monthlyExpense: 24800,
  annualExpense: 286400,
};

export const expenseRecords = [
  { name: "Priest Honorarium", category: "Salary", amount: 8000, date: "2025-05-01", notes: "Monthly dakshina" },
  { name: "Deva Batti Supplies", category: "Puja Items", amount: 3200, date: "2025-05-02", notes: "Oil, wicks, camphor" },
  { name: "Electricity Bill", category: "Utilities", amount: 3450, date: "2025-05-05", notes: "May 2025 MSEB bill" },
  { name: "Flowers & Garlands", category: "Puja Items", amount: 2400, date: "2025-05-08", notes: "Weekly supply" },
  { name: "Cleaning & Maintenance", category: "Upkeep", amount: 1800, date: "2025-05-12", notes: "Sweeper and cleaning" },
  { name: "Annadanam (Prasad)", category: "Community", amount: 5950, date: "2025-05-18", notes: "Sunday mahaprasad" },
] as const;

export const committee = [
  { name: "Shri Ramesh Sharma", role: "President (अध्यक्ष)", phone: "+91 98765 43210", initials: "RS" },
  { name: "Shri Anil Deshmukh", role: "Vice President", phone: "+91 98765 43211", initials: "AD" },
  { name: "Shri Vikram Kulkarni", role: "Treasurer (खजिनदार)", phone: "+91 98765 43212", initials: "VK" },
  { name: "Smt. Sunita Patil", role: "Secretary (सचिव)", phone: "+91 98765 43213", initials: "SP" },
  { name: "Shri Suresh Joshi", role: "Member", phone: "+91 98765 43214", initials: "SJ" },
  { name: "Smt. Meera Jadhav", role: "Member", phone: "+91 98765 43215", initials: "MJ" },
] as const;

export const announcements = [
  {
    title: "Mahashivratri Utsav — Grand Celebration",
    date: "2025-07-15",
    type: "Festival",
    body: "All villagers are invited for the annual Mahashivratri celebration. Rudrabhishek at 5:00 AM, Mahaprasad at 12:30 PM.",
  },
  {
    title: "Monthly Committee Meeting",
    date: "2025-07-05",
    type: "Meeting",
    body: "Monthly review meeting at the temple sabhagriha. All committee members and interested villagers are welcome.",
  },
  {
    title: "Vargani Collection — 2025-26",
    date: "2025-06-28",
    type: "Notice",
    body: "This year's Vargani collection has started. Please contact the treasurer or any committee member to contribute.",
  },
  {
    title: "Guru Purnima Satsang",
    date: "2025-07-21",
    type: "Festival",
    body: "Bhajan and satsang from 6:00 PM followed by aarti and prasad. Villagers are requested to attend with family.",
  },
] as const;

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
