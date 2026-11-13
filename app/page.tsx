import { principles } from "@/content/site-data";

const linkedTerms: Record<string, string> = {
  "25 IQ points": "https://kk.org/thetechnium/25-iq-points/",
  "John J. Raskob": "https://en.wikipedia.org/wiki/John_J._Raskob",
};

function renderDetail(text: string) {
  return text.split(/(25 IQ points|John J\. Raskob)/g).map((part, index) => (
    linkedTerms[part] ? <a href={linkedTerms[part]} key={`${part}-${index}`} target="_blank" rel="noreferrer">{part}</a> : part
  ));
}

export default function HomePage() {
  return (
    <main id="main" className="content home-content">
      <h1>Jake Katz</h1>
      <section aria-labelledby="about-heading">
        <h2 id="about-heading">Some things about me:</h2>
        <ul className="about-list">
          <li>Grew up in Andover, MA</li>
          <li>Live in New York</li>
          <li>In a postgraduate rotational program at Hearst, continuing to learn and explore</li>
          <li>Am fascinated by psycholinguistics, especially <a href="https://plato.stanford.edu/entries/pragmatics/" target="_blank" rel="noreferrer">pragmatics</a> and <a href="https://sites.socsci.uci.edu/~lpearl/courses/readings/WolffHolmes2010_LinguisticRelativity.pdf" target="_blank" rel="noreferrer">linguistic relativity</a></li>
          <li>Some of my favorite books include:
            <ul className="book-inline-list">
              <li><em>Factfulness</em> by Hans Rosling | <em>Moral Tribes</em> by Joshua Greene | <em>Sapiens</em> by Yuval Noah Harari | <em>Guns, Germs, and Steel</em> by Jared Diamond | <em>The Family</em> by David Laskin | <em>Money Kings</em> by Daniel Schulman | <em>The Power Broker</em> by Robert Caro | <em>A More Beautiful Question</em> by Warren Berger | <em>Genius: The Life and Science of Richard Feynman</em> by James Gleick | <em>North Woods</em> by Daniel Mason | <em>The Orphan Master’s Son</em> by Adam Johnson</li>
            </ul>
          </li>
          <li>Went from finishing last in a <a href="https://archive.ph/1BB81" target="_blank" rel="noreferrer">triathlon</a> to finishing a <a href="https://runsignup.com/Race/Results/41211/IndividualResult/YxXF?resultSetId=649391#U115999328" target="_blank" rel="noreferrer">marathon in under 4 hours</a></li>
          <li>Started <a href="https://stanforddaily.com/2022/10/18/scores-of-stanford-students-are-ditching-their-wheels-for-no-bike-wednesdays/" target="_blank" rel="noreferrer">No Bike Wednesday</a>, a movement to ditch bikes at Stanford</li>
          <li>Hope to one day take an RV around the country and spend one week in every state, learning about the wide range of experiences that we call American culture</li>
          <li>Many of my values come from my Jewish upbringing. After the Tree of Life synagogue attack, I began wearing a yarmulke, not for religious reasons, but to make my Jewish identity visible and give people a chance to ask questions and learn about Jewish life and values</li>
        </ul>
      </section>

      <section className="ideas-section" aria-labelledby="ideas-heading">
        <h2 id="ideas-heading">Ideas that are important to me:</h2>
        <ul className="ideas-list">
          {principles.map((principle) => (
            <li key={principle.title}><strong>{principle.title}</strong>
              <ul>{principle.details.map((detail) => <li key={detail}>{renderDetail(detail)}</li>)}</ul>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
