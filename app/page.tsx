import './home.css';
import { stories, storyHomePath } from './story-data';

export default function Home() {
  return (
    <main className="home-page">
      <div className="home-content">
        <h1>Stories</h1>
        <section className="story-list" aria-label="Available stories">
          {stories.map((story) => (
            <article className="story-card" key={story.slug}>
              <h2><a href={storyHomePath(story.slug)}>{story.title}</a></h2>
              <p>{story.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
