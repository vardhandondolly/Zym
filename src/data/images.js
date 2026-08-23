// Centralized image configuration.
// All external imagery is sourced from Unsplash (free to use) and can be
// swapped out later by editing the URLs below.

const u = (id, w = 1600, q = 80) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const images = {
  heroBg: u("photo-1534438327276-14e5300c3a48", 2000),
  aboutMain: u("photo-1571019613454-1cb2f99b2d8b", 1400),
  aboutSecondary: u("photo-1517836357463-d25dfeac3438", 900),
  ctaBand: u("photo-1583454110551-21f2fa2afe61", 2000),
  contactBg: u("photo-1584466977773-e625c37cdd50", 1600),

  programs: {
    strength: u("photo-1526506118085-60ce8714f8c5", 1000),
    weightLoss: u("photo-1476480862126-209bfaa8edc8", 1000),
    muscle: u("photo-1541534741688-6078c6bfb5c5", 1000),
    hiit: u("photo-1571731956672-f2b94d7dd0cb", 1000),
    functional: u("photo-1517838277536-f5f99be501cd", 1000),
    personal: u("photo-1594381898411-846e7d193883", 1000),
  },

  trainers: {
    alex: u("photo-1567013127542-490d757e51fc", 900),
    sarah: u("photo-1544005313-94ddf0286df2", 900),
    mike: u("photo-1500648767791-00dcc994a43e", 900),
    emma: u("photo-1517841905240-472988babdf9", 900),
  },

  facilities: {
    weights: u("photo-1571902943202-507ec2618e8f", 1200),
    cardio: u("photo-1540497077202-7c8a3999166f", 1200),
    functional: u("photo-1517836357463-d25dfeac3438", 1200),
    studio: u("photo-1583500178690-f7fd7bcf10c6", 1200),
    lockers: u("photo-1519861531473-9200262188bf", 1200),
    recovery: u("photo-1595078475328-1ab05d0a6a0e", 1200),
  },

  transformations: {
    t1: u("photo-1517963879433-6ad2b056d712", 900),
    t2: u("photo-1571008887538-b36bb32f4571", 900),
    t3: u("photo-1548690312-e3b507d8c110", 900),
    t4: u("photo-1584466977773-e625c37cdd50", 900),
    t5: u("photo-1550345332-09e3ac987658", 900),
    t6: u("photo-1607962837359-5e7e89f86776", 900),
  },

  testimonials: {
    rahul: u("photo-1500648767791-00dcc994a43e", 200),
    priya: u("photo-1544005313-94ddf0286df2", 200),
    arjun: u("photo-1519085360753-af0119f7cbe7", 200),
  },

  exercises: {
    benchPress: u("photo-1571019613454-1cb2f99b2d8b", 800),
    squats: u("photo-1534368270820-9de3d8053204", 800),
    deadlift: u("photo-1541534741688-6078c6bfb5c5", 800),
    pullUps: u("photo-1541534401786-2077eed87a74", 800),
    shoulderPress: u("photo-1517836357463-d25dfeac3438", 800),
    bicepCurl: u("photo-1584466977773-e625c37cdd50", 800),
    tricepPushdown: u("photo-1546483875-ad9014c88eba", 800),
    lunges: u("photo-1595078475328-1ab05d0a6a0e", 800),
    plank: u("photo-1518611012118-696072aa579a", 800),
  },
};

export default images;
