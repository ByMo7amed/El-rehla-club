// =============== NEWS ===============
const newsData = [
  { id:1, title:"Club Wins Best Student Organization 2026",
    date:"2026-11-01", emoji:"🏆",
    excerpt:"We are thrilled to announce that our club has been awarded 'Best Student Organization' for the second year in a row!" },
  { id:2, title:"New Partnership with Google Developer Groups",
    date:"2026-10-20", emoji:"🤝",
    excerpt:"Exciting news! We've partnered with GDG to bring more workshops and resources to our members." },
  { id:3, title:"Record Attendance at Hackathon 2026",
    date:"2026-10-05", emoji:"📈",
    excerpt:"Over 150 students participated in our last hackathon — the biggest event in the club's history." },
  { id:4, title:"New Learning Library Launched",
    date:"2026-09-15", emoji:"📚",
    excerpt:"Members now have access to a curated library of tutorials, courses, and reading materials." }
];

// =============== GALLERY ===============
const galleryData = [
  { id:1, emoji:"🎉", caption:"Opening Ceremony 2026" },
  { id:2, emoji:"💻", caption:"Coding Workshop" },
  { id:3, emoji:"🤖", caption:"Robotics Demo Day" },
  { id:4, emoji:"🏆", caption:"Hackathon Winners" },
  { id:5, emoji:"🎤", caption:"Guest Speaker Session" },
  { id:6, emoji:"👥", caption:"Team Meetup" },
  { id:7, emoji:"📸", caption:"Group Photo 2026" },
  { id:8, emoji:"🎨", caption:"Design Marathon" }
];

// =============== FAQ ===============
const faqData = [
  { q:"How do I join the club?", a:"Simply register on our website, or visit us during office hours in Building C, Room 105." },
  { q:"Is membership free?", a:"Yes! Membership is completely free for all Faculty of IT students." },
  { q:"Do I need prior experience to join events?", a:"Not at all. Most of our workshops are beginner-friendly, and our team is always ready to help." },
  { q:"Can I propose an event idea?", a:"Absolutely! Contact us through the Contact page and we'll get back to you within 48 hours." },
  { q:"How do I know about upcoming events?", a:"Check the Events page regularly, or follow us on social media for instant updates." }
];

// =============== UTILITIES ===============
function getQueryParam(name){
  return new URLSearchParams(window.location.search).get(name);
}