const photoFiles = [
  'WhatsApp Image 2025-01-25 at 15.10.46_0e2a4ad0.jpg',
  'WhatsApp Image 2025-01-25 at 15.10.47_87aebf5b.jpg',
  'WhatsApp Image 2025-01-25 at 15.10.48_8c66698a.jpg',
  'WhatsApp Image 2025-01-25 at 15.10.48_b7ab8b47.jpg',
  'WhatsApp Image 2025-01-25 at 15.10.51_ec09ba8e.jpg',
  'WhatsApp Image 2025-01-25 at 15.10.53_869193e2.jpg',
  'WhatsApp Image 2025-01-25 at 15.10.54_0ed74a39.jpg',
  'WhatsApp Image 2025-01-25 at 15.10.55_6461995f.jpg',
  'animals.jpg', 'award.jpg', 'c.png', 'cd1.jpg', 'cd2.jpg', 'cd3.jpg', 'cd4.jpg', 'cd5.jpg', 'cd6.jpg', 'cd7.jpg', 'circuit.jpg', 'class.jpg', 'flowers.jpg', 'foot.jpg', 'fruits.jpg', 'hero.jpg', 'kkings.jpg', 'lqal.jpg', 'pzal.jpg', 'pzalmi.jpg', 'pzlmi.jpg', 'qglad.jpg', 'tour.jpg', 'tour10.jpg', 'tour11.jpg', 'tour12.jpg', 'tour2.jpg', 'tour3.jpg', 'tour4.jpg', 'tour5.jpg', 'tour6.jpg', 'tour7.jpg', 'tour8.jpg', 'tour9.jpg', 'writing.jpg',
];

export const schoolPhotos = photoFiles.map((file, index) => ({
  src: `/Pics/${encodeURIComponent(file)}`,
  alt: `School photograph ${index + 1} from Ghazali Public School, Mona Syedan`,
}));

export const schoolProfile = {
  name: 'Ghazali Public School Mona Syedan',
  branch: 'The Ghazalian Group of Colleges',
  startingYear: 2015,
  totalStudents: 180,
  freeStudents: 60,
  concessionStudents: 40,
  teachers: 12,
  classes: 'Nursery to Eight',
  teacherQualifications: ['BA', 'B.Com', 'MA', 'MSc', 'BS'],
  building: ['9 rooms', '2 washrooms', 'Office'],
  syllabus: ['Afaq Sunseries', 'PTB'],
  facilities: [
    'Computer lab', 'Water cooler', 'Swings', 'Airy classrooms', 'Classroom furniture', 'Tuck shop', 'Vast playground', 'LED', 'Security guard',
  ],
};

export const localEvents = [
  { title: 'Sports Gala', detail: 'Cricket, badminton, football and races.', image: 'qglad.jpg' },
  { title: 'Culture Festival', detail: 'Activities celebrating the cultures of Pakistan’s provinces.', image: 'cd2.jpg' },
  { title: 'Independence Day', detail: 'A school celebration of Pakistan’s Independence Day.' },
  { title: 'Field Trip', detail: 'A day out together, learning beyond the classroom.', image: 'tour7.jpg' },
  { title: 'Eid Milan Party', detail: 'An Eid celebration with the school community.', image: 'cd7.jpg' },
  { title: 'Colour Day', detail: 'A colourful day of shared classroom activities.', image: 'pzal.jpg' },
  { title: 'Summer Gala', detail: 'A seasonal school gathering for students.', image: 'cd5.jpg' },
  { title: 'Defence Day', detail: 'A school observance of Defence Day.' },
  { title: 'Annual Function', detail: 'A yearly celebration of student participation and school life.', image: 'award.jpg' },
  { title: 'Farewell Party', detail: 'A chance for students to celebrate and say farewell.' },
];

export const achievements = [
  { year: '2017', className: '5th Class', note: 'Top position in the centre' },
  { year: '2020', className: '9th Class', note: 'Top position in the centre' },
];

export const paymentMethods = [
  { name: 'Easypaisa', kind: 'Mobile wallet', mark: 'e', className: 'easypaisa' },
  { name: 'JazzCash', kind: 'Mobile wallet', mark: 'J', className: 'jazzcash' },
  { name: 'Deutsche Bank', kind: 'Bank transfer', mark: 'DB', className: 'deutsche' },
];
