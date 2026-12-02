import { useParams } from 'react-router';
import EditorialArticle from '../components/EditorialArticle';
import EditorialIndex from '../components/EditorialIndex';
import { newsStoriesData } from '../data/newsStories';

const indexCopy = {
  eyebrow: 'CHS News Desk',
  heading: 'Maharashtra housing',
  accent: 'society news',
  intro: 'Updates for housing society members and managing committees on building maintenance, finance, redevelopment, and community notices.',
  singular: 'story',
  plural: 'stories',
  sectionId: 'news-stories',
  searchPlaceholder: 'Try redevelopment or audit',
  preview: 'Fictional news stories for preview.',
};

const articleCopy = {
  backLabel: 'Back to news',
  missingTitle: 'Story not found',
  missingDescription: 'Browse the news desk to find another update.',
  preview: 'Fictional news story for preview.',
};

export default function News() {
  const { slug } = useParams();

  return slug
    ? <EditorialArticle posts={newsStoriesData} basePath="/news" copy={articleCopy} />
    : <EditorialIndex posts={newsStoriesData} basePath="/news" copy={indexCopy} />;
}
