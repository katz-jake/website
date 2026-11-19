export type Book = {
  title: string;
  author: string;
  coverUrl?: string;
  buyUrl?: string;
};

export type MediaItem = {
  title: string;
  creator: string;
  previewUrl?: string;
  artworkUrl?: string;
  spotifyUrl?: string;
  appleUrl?: string;
  otherUrl?: string;
};

export const books: Book[] = [
  { title: "Factfulness", author: "Hans Rosling", buyUrl: "https://www.barnesandnoble.com/w/factfulness-hans-rosling/1127546328", coverUrl: "https://books.google.com/books/content?id=2vm-wQEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
  { title: "Moral Tribes", author: "Joshua Greene", buyUrl: "https://www.barnesandnoble.com/w/moral-tribes-joshua-greene/1114980160", coverUrl: "https://books.google.com/books/content?id=xIeAAgAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
  { title: "Sapiens", author: "Yuval Noah Harari", buyUrl: "https://www.barnesandnoble.com/w/sapiens-yuval-noah-harari/1118611502", coverUrl: "https://books.google.com/books/content?id=yDHZzwEACAAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
  { title: "Guns, Germs, and Steel", author: "Jared Diamond", buyUrl: "https://www.barnesandnoble.com/w/guns-germs-and-steel-jared-diamond/1100290895", coverUrl: "https://books.google.com/books/content?id=1lBu_bqSsSMC&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
  { title: "The Family", author: "David Laskin", buyUrl: "https://www.barnesandnoble.com/w/the-family-david-laskin/1114924470?ean=9780143125891", coverUrl: "https://books.google.com/books/content?id=mpdPEAAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
  { title: "Money Kings", author: "Daniel Schulman", buyUrl: "https://www.barnesandnoble.com/w/the-money-kings-daniel-schulman/1143072866", coverUrl: "https://books.google.com/books/content?id=mI0VEQAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
  { title: "The Power Broker", author: "Robert Caro", buyUrl: "https://www.barnesandnoble.com/w/the-power-broker-robert-a-caro/1003245390?ean=9780394720241", coverUrl: "https://books.google.com/books/content?id=gShR8MLd9kYC&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
  { title: "A More Beautiful Question", author: "Warren Berger", buyUrl: "https://www.barnesandnoble.com/w/a-more-beautiful-question-warren-berger/1115864937", coverUrl: "https://books.google.com/books/content?id=ke3VAQAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
  { title: "Genius: The Life and Science of Richard Feynman", author: "James Gleick", buyUrl: "https://www.barnesandnoble.com/w/genius-james-gleick/1111352949", coverUrl: "https://books.google.com/books/content?id=IWQ_y90P2uIC&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
  { title: "North Woods", author: "Daniel Mason", buyUrl: "https://www.barnesandnoble.com/w/north-woods-daniel-mason/1142833884", coverUrl: "https://books.google.com/books/content?id=qQqvEAAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
  { title: "The Orphan Master’s Son", author: "Adam Johnson", buyUrl: "https://www.barnesandnoble.com/w/the-orphan-masters-son-adam-johnson/1100054498", coverUrl: "https://books.google.com/books/content?id=36lIc9XOB8UC&printsec=frontcover&img=1&zoom=1&source=gbs_api" },
];

// Temporary sample songs for trying the click-to-play preview. Replace with Jake's picks.
export const music: MediaItem[] = [
  {
    title: "Here Comes the Sun",
    creator: "The Beatles",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cd/7d/83/cd7d834f-34bf-7be0-1647-0fb0920d25a7/mzaf_5281747653026802926.plus.aac.p.m4a",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/df/db/61/dfdb615d-47f8-06e9-9533-b96daccc029f/18UMGIM31076.rgb.jpg/600x600bb.jpg",
    spotifyUrl: "https://open.spotify.com/track/6dGnYIeXmHdcikdzNNDMm2",
    appleUrl: "https://music.apple.com/us/album/here-comes-the-sun/1441164426?i=1441164589",
  },
  {
    title: "Dreams",
    creator: "Fleetwood Mac",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/b6/5a/4b/b65a4b6f-54dd-ee99-0b36-98e27d5b5dd8/mzaf_13813391014293209258.plus.aac.p.m4a",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/d2/48/f4/d248f4ae-a7e4-a48e-1588-6617de3e8d76/mzi.izeorbmm.jpg/600x600bb.jpg",
    spotifyUrl: "https://open.spotify.com/track/0ofHAoxe9vBkTCp2UQIavz",
    appleUrl: "https://music.apple.com/us/album/dreams/202271826?i=202272624",
  },
  {
    title: "Fast Car",
    creator: "Tracy Chapman",
    previewUrl: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6f/52/41/6f5241a2-3e98-3c1f-3cda-11f34da680aa/mzaf_3951335061988287211.plus.aac.p.m4a",
    artworkUrl: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/b8/c4/31/b8c431e9-a67d-3917-72e5-be9f5a1ebc46/075596077460.jpg/600x600bb.jpg",
    spotifyUrl: "https://open.spotify.com/track/2M9ro2krNb7nr7HSprkEgo",
    appleUrl: "https://music.apple.com/us/album/fast-car/79565550?i=79565507",
  },
];
export const podcasts: MediaItem[] = [];

export const principles = [
  { title: "Small things are the big things", details: ["How you choose to approach the small things in life is critical", "Attention to small details goes a long way, and is noticed and appreciated"] },
  { title: "If you want to see your future, look at your average Tuesday", details: ["The decisions you make on an average day compound over time, shaping who you become", "If one day is particularly bad or particularly good, try not to let it have an outsized impact. Instead, focus on setting reliable good habits"] },
  { title: "Enthusiasm matters!", details: ["Loving the work you do is infectious and gives you an advantage over people who are just going through the motions", "What you put into things is what you get out of them; there are no long-term shortcuts", "Being enthusiastic is worth 25 IQ points"] },
  { title: "Make an effort to be kind to others", details: ["We have no idea what others are going through, and should strive to be understanding and empathetic", "When you are pleasant to be around, people want to be around you"] },
  { title: "Express your gratitude for others often and honestly", details: ["We never know whether we will have the chance to share it in the future", "Everyone deserves to know the positive ways in which they have impacted your life"] },
  { title: "Don’t be afraid to ask questions", details: ["Questions allow us to gain a deeper understanding of the people and world around us", "Those with answers that may seem obvious are often the most important ones to ask"] },
  { title: "Knowing something’s name and understanding it are fundamentally different propositions", details: ["We need to speak a common language, but using jargon to disguise a lack of understanding shortchanges everyone in the conversation"] },
  { title: "Cherish the opportunities you have to be nervous", details: ["When we are nervous, it is because we are faced with an exciting opportunity—lean in"] },
  { title: "Challenges are opportunities", details: ["When things are challenging in our personal lives, it is an opportunity to assess what is not going well and make improvements", "When things are not going well at work or in the world, it is an opportunity to make a difference and bring light to those around you", "We are never without problems, but we are not always aware of what they are. Be grateful when you recognize a problem and can take steps toward improving it"] },
  { title: "Life has peaks and valleys", details: ["It is important not to get too bogged down in the valleys or too complacent at the peaks", "Life comes in waves; where there are local maxima, there must also be local minima", "We can only understand things in relation to each other. In order for there to be good, there must be evil. In order for there to be comedy, there must be tragedy"] },
  { title: "We are capable of more than we expect", details: ["The only way to know is to reach your limit and continue to push for growth"] },
  { title: "Know the power of your words and value the power of your word", details: ["Once trust is broken, it is very hard to repair; treat honesty and integrity with the appropriate care", "Your words can have an extreme impact on others, positively and negatively. Choose positive"] },
  { title: "Don’t live for people in your past, live for your future self", details: ["No one cares past a cursory LinkedIn or Instagram search", "What is most important is maintaining good health, a good attitude, and good friends"] },
  { title: "How you treat the people around you is what people will remember when you die", details: ["Almost no one I know has heard of John J. Raskob, a financial leader in the 1920s and the man behind the Empire State Building. Odds are, you will not be remembered for your work 100 years from now. By making a positive impact on your family and friends, your legacy can live on"] },
];
