import { useParams } from 'react-router-dom';
import PrivacyPolicy from '../components/legal/PrivacyPolicy';
import TermsOfService from '../components/legal/TermsOfService';

function Legal() {
  const { type } = useParams();

  return (
    <section className="container">
      {type === 'privacy' && <PrivacyPolicy />}
      {type === 'terms' && <TermsOfService />}

      {!['privacy', 'terms'].includes(type) && (
        <p>Legal page not found.</p>
      )}
    </section>
  );
}

export default Legal;
