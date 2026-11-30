import appleMusicCatalog from "./apple-music-catalog.json";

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
  { title: "A Thousand Splendid Suns", author: "Khaled Hosseini", coverUrl: "https://covers.openlibrary.org/b/id/8579790-L.jpg" },
  { title: "Pachinko", author: "Min Jin Lee", coverUrl: "https://covers.openlibrary.org/b/id/8044605-L.jpg" },
  { title: "The Glass Castle", author: "Jeannette Walls", coverUrl: "https://covers.openlibrary.org/b/id/11517692-L.jpg" },
  { title: "Gambler", author: "Billy Walters", coverUrl: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781668032855/gambler-9781668032855_hr.jpg" },
  { title: "The Wisdom of Heschel", author: "Abraham Joshua Heschel", coverUrl: "https://covers.openlibrary.org/b/id/7152655-L.jpg" },
  { title: "From Beirut to Jerusalem", author: "Thomas Friedman", coverUrl: "https://covers.openlibrary.org/b/id/222972-L.jpg" },
  { title: "Brave New World", author: "Aldous Huxley", coverUrl: "https://covers.openlibrary.org/b/id/8231823-L.jpg" },
  { title: "The Plague", author: "Albert Camus", coverUrl: "https://covers.openlibrary.org/b/isbn/9780679720218-L.jpg" },
  { title: "The Road", author: "Cormac McCarthy", coverUrl: "https://covers.openlibrary.org/b/id/198120-L.jpg" },
  { title: "A Canticle for Leibowitz", author: "Walter M. Miller Jr.", coverUrl: "https://covers.openlibrary.org/b/id/10221348-L.jpg" },
  { title: "The Warlock Series", author: "Christopher Stasheff", coverUrl: "https://covers.openlibrary.org/b/id/283718-L.jpg" },
  { title: "Odd and the Frost Giants", author: "Neil Gaiman", coverUrl: "https://covers.openlibrary.org/b/id/8783112-L.jpg" },
  { title: "Caste", author: "Isabel Wilkerson", coverUrl: "https://covers.openlibrary.org/b/id/10201429-L.jpg" },
  { title: "Who Can You Trust", author: "Rachel Botsman", coverUrl: "https://www.hachettebookgroup.com/wp-content/uploads/2024/01/9781541773684.jpg?w=427" },
  { title: "On the Road", author: "Jack Kerouac", coverUrl: "https://covers.openlibrary.org/b/id/34655-L.jpg" },
  { title: "The Righteous Mind", author: "Jonathan Haidt", coverUrl: "https://covers.openlibrary.org/b/id/7256782-L.jpg" },
  { title: "The Content Trap", author: "Bharat Anand", coverUrl: "https://covers.openlibrary.org/b/id/12607955-L.jpg" },
  { title: "Discipline is Destiny", author: "Ryan Holiday", coverUrl: "https://covers.openlibrary.org/b/isbn/9780593191699-L.jpg" },
  { title: "There There", author: "Tommy Orange", coverUrl: "https://covers.openlibrary.org/b/id/8312263-L.jpg" },
  { title: "iCon Steve Jobs", author: "Jeffrey Young", coverUrl: "https://covers.openlibrary.org/b/id/307059-L.jpg" },
  { title: "Liar's Poker", author: "Michael Lewis", coverUrl: "https://covers.openlibrary.org/b/id/204556-L.jpg" },
  { title: "Thank You", author: "Sly Stone", coverUrl: "https://covers.openlibrary.org/b/id/14436009-L.jpg" },
  { title: "The Partners", author: "James B. Stewart", coverUrl: "https://covers.openlibrary.org/b/id/7101828-L.jpg" },
  { title: "Black Edge", author: "Sheelah Kolhatkar", coverUrl: "https://covers.openlibrary.org/b/id/8821956-L.jpg" },
  { title: "Tyranny of the Minority", author: "Daniel Ziblatt and Steven Levitsky", coverUrl: "https://covers.openlibrary.org/b/isbn/9780593443095-L.jpg" },
];

const musicPicks: Pick<MediaItem, "title" | "creator" | "spotifyUrl" | "appleUrl">[] = [
  { title: "Sunday Candy", creator: "Nico Segal" },
  { title: "Free Fallin' (Live)", creator: "John Mayer" },
  { title: "Carry On", creator: "Sebastian Kole" },
  { title: "Location", creator: "Khalid" },
  { title: "Africa", creator: "TOTO" },
  { title: "Stand By Me", creator: "Ben E. King" },
  { title: "Candyman", creator: "Zedd" },
  { title: "I Want It That Way", creator: "Backstreet Boys" },
  { title: "Tudo Bom", creator: "Static & Ben El" },
  { title: "Energy", creator: "Drake" },
  { title: "I Want You Back", creator: "The Jackson 5" },
  { title: "Congratulations", creator: "Post Malone" },
  { title: "Waiting On the World to Change", creator: "John Mayer" },
  { title: "Vivir Mi Vida", creator: "Marc Anthony" },
  { title: "Don't Stop Me Now", creator: "Queen" },
  { title: "The Gambler", creator: "Kenny Rogers" },
  { title: "Viva La Vida", creator: "Coldplay" },
  { title: "Young Dumb & Broke", creator: "Khalid" },
  { title: "Two Princes", creator: "Spin Doctors" },
  { title: "Bohemian Rhapsody", creator: "Queen" },
  { title: "Where You're At", creator: "Allen Stone" },
  { title: "Let Her Go", creator: "Passenger" },
  { title: "All of Me", creator: "John Legend" },
  { title: "(What A) Wonderful World", creator: "Sam Cooke" },
  { title: "I Won't Give Up", creator: "Jason Mraz" },
  { title: "One Man Can Change The World", creator: "Big Sean" },
  { title: "Lost My Mind (Wake Up)", creator: "BUNT." },
  { title: "DO 4 LOVE", creator: "Snoh Aalegra" },
  { title: "Jungle", creator: "Fred again.." },
  { title: "Beside Of Me", creator: "nimino" },
  { title: "Runaway (U & I)", creator: "Ian Asher" },
  { title: "Help Me Lose My Mind (Sped Up)", creator: "Gravagerz" },
  { title: "Isn't She Lovely", creator: "Stevie Wonder" },
  { title: "I'd Rather Go Blind", creator: "Etta James" },
  { title: "By and By", creator: "Caamp" },
  { title: "Coyote", creator: "Mt. Joy" },
  { title: "Come as You Are", creator: "Zach Bryan" },
  { title: "Walkin' Back to Georgia", creator: "Jim Croce" },
  { title: "Ramblin Man", creator: "Sam Barber" },
  { title: "San Luis", creator: "Gregory Alan Isakov" },
  { title: "Hey Driver", creator: "Zach Bryan" },
  { title: "Simple Man", creator: "Lynyrd Skynyrd" },
  { title: "Sweet Home Alabama", creator: "Lynyrd Skynyrd" },
  { title: "Bathroom Light", creator: "Mt. Joy" },
  { title: "Everything Under The Sun", creator: "Waylon Wyatt" },
  { title: "Jersey Giant", creator: "Evan Honer" },
  { title: "Ain't No Mountain High Enough", creator: "Marvin Gaye" },
  { title: "Lean on Me", creator: "Bill Withers" },
  { title: "A Change Is Gonna Come", creator: "Sam Cooke" },
  { title: "Lovely Day", creator: "Bill Withers" },
  { title: "My Girl", creator: "The Temptations" },
  { title: "(Sittin' On) the Dock of the Bay", creator: "Otis Redding" },
  { title: "When a Man Loves a Woman", creator: "Percy Sledge" },
  { title: "Heartbreak Anniversary", creator: "Giveon" },
  { title: "Do You Remember", creator: "Chance the Rapper" },
  { title: "Ultralight Beam", creator: "Kanye West" },
  { title: "All My Life", creator: "Lil Durk" },
  { title: "Till I Collapse", creator: "Eminem" },
  { title: "Remember the Name", creator: "Fort Minor" },
  { title: "Dancing in the Moonlight", creator: "Toploader" },
  { title: "I'm Shipping Up To Boston", creator: "Dropkick Murphys" },
  { title: "Dog Days Are Over", creator: "Florence + The Machine" },
  { title: "No Broke Boys", creator: "Disco Lines", spotifyUrl: "https://open.spotify.com/track/3cZajhyr8LmtPfHZ9296tj" },
  { title: "NOKIA", creator: "Drake" },
  { title: "Nothing Can Change This Love", creator: "Sam Cooke" },
  { title: "Lado Frágil", creator: "Carín León", spotifyUrl: "https://open.spotify.com/track/4k1bSVbcm2S8f3AXNu1ikQ" },
  { title: "Elegantly Wasted", creator: "Hermanos Gutiérrez" },
  { title: "8TEEN", creator: "Khalid" },
  { title: "Magic In The Hamptons", creator: "Social House" },
  { title: "Go Flex", creator: "Post Malone" },
  { title: "Only One", creator: "Kanye West" },
  { title: "Vibin' Out", creator: "FKJ" },
  { title: "Paradise", creator: "Jeremih" },
  { title: "Forever Young", creator: "Alphaville" },
  { title: "UCLA", creator: "RL Grime" },
  { title: "Santeria", creator: "Sublime" },
  { title: "Follow You To Virgie", creator: "Tyler Childers" },
  { title: "Beneath Oak Trees", creator: "Dylan Gossett" },
  { title: "Fire and Rain", creator: "James Taylor" },
  { title: "Arkansas Diamond", creator: "Waylon Wyatt" },
  { title: "Put Your Records On", creator: "Corinne Bailey Rae" },
  { title: "Pink Skies (Demo)", creator: "Wiley from Atlanta", spotifyUrl: "https://open.spotify.com/track/4NeHCGpTPVCudqVpJiT7O9" },
  { title: "Shout, Pts. 1 & 2", creator: "The Isley Brothers" },
  { title: "Ain't No Sunshine", creator: "Bill Withers" },
  { title: "Blessings", creator: "Chance the Rapper" },
  { title: "Tie Me Down", creator: "Gryffin" },
  { title: "California Dreamin'", creator: "Chris Lorenzo" },
  { title: "Kvish Hachof", creator: "Static & Ben El" },
  { title: "Shabbos Juice", creator: "L'Chaim OG" },
  { title: "One Day", creator: "Matisyahu" },
];

export const music: MediaItem[] = musicPicks.map((song) => {
  const searchTerm = encodeURIComponent(`${song.title} ${song.creator}`);
  const catalogEntry = appleMusicCatalog.find(
    (entry) => entry.title === song.title && entry.creator === song.creator,
  );

  return {
    ...song,
    previewUrl: catalogEntry?.previewUrl,
    artworkUrl: catalogEntry?.artworkUrl,
    appleUrl: song.appleUrl ?? catalogEntry?.appleUrl ?? `https://music.apple.com/us/search?term=${searchTerm}`,
    spotifyUrl: song.spotifyUrl ?? `https://open.spotify.com/search/${searchTerm}`,
  };
});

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
