import TextPage from '@/components/TextPage';

export default function Privacy() {
  return (
    <TextPage title="Privacy" lead="What this website keeps, in plain words.">
      <h2>Your bag</h2>
      <p>The pieces you add are saved in your own browser. We do not see them until you send them to us. Emptying the bag, or clearing your browser’s site data, removes them.</p>
      <h2>Links shared by our team</h2>
      <p>If you arrive through a link that one of our team shared, your browser remembers which link it was for 30 days, with a random number. We are told once that the link was opened. We are not told your name.</p>
      <h2>Visiting the site</h2>
      <p>There are no advertising cookies and no accounts. Our hosting provider, Vercel, handles the technical details any website receives, such as your IP address and browser type.</p>
      <h2>When you write to us</h2>
      <p>We use what you send us to answer you and to arrange what you ask for. The messaging or email service you choose has its own privacy terms.</p>
    </TextPage>
  );
}
