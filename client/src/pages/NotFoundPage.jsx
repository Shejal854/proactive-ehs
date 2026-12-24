import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner.jsx';

export default function NotFoundPage() {
  return (
    <PageBanner title="Page not found">
      <p>The page you’re looking for doesn’t exist. <Link to="/">Return to the home page</Link>.</p>
    </PageBanner>
  );
}
