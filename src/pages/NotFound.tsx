import { Link } from 'react-router';
import Page from '@/components/Page';

export default function NotFound() {
  return (
    <Page title="Page not found" className="shell pb-section pt-16 text-center lg:pt-24">
      <h1 className="h2">We cannot find that page</h1>
      <p className="mt-3 text-quiet">The piece may have left the edit, or the link may be old.</p>
      <Link to="/new-in" className="btn mt-7">See what is in the edit</Link>
    </Page>
  );
}
