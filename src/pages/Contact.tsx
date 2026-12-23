import { Link } from 'react-router';
import ContactLinks from '@/components/ContactLinks';
import TextPage from '@/components/TextPage';

export default function Contact() {
  return (
    <TextPage title="Contact" lead="Ask about a piece, a size, a stone weight or another metal.">
      <p>If you have pieces in mind, add them to your <Link to="/bag">bag</Link> first. It writes the message for you, with every detail we need.</p>
      <div className="max-w-sm pt-2"><ContactLinks text="Hello TULAE, I have a question about " /></div>
    </TextPage>
  );
}
