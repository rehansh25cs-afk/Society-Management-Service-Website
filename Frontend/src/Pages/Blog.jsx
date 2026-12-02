import { useParams } from 'react-router';
import EditorialArticle from '../components/EditorialArticle';
import EditorialIndex from '../components/EditorialIndex';
import { blogPostsData } from '../data/blog';

const indexCopy = {
  eyebrow: 'Insights & guides',
  heading: 'Housing society',
  accent: 'management blog',
  intro: 'Practical reads for Maharashtra housing society committees, from preparing for an AGM to making maintenance bills and society records easier to understand.',
  singular: 'article',
  plural: 'articles',
  sectionId: 'blog-articles',
  searchPlaceholder: 'Try AGM or maintenance',
  preview: 'Sample articles for preview.',
};

const articleCopy = {
  backLabel: 'Back to blog',
  missingTitle: 'Article not found',
  missingDescription: 'Browse the blog to find another guide.',
  preview: 'Sample article for preview.',
};

export default function Blog() {
  const { slug } = useParams();

  return slug
    ? <EditorialArticle posts={blogPostsData} basePath="/blog" copy={articleCopy} />
    : <EditorialIndex posts={blogPostsData} basePath="/blog" copy={indexCopy} />;
}
