import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';

export default function NotFound() {
  return (
    <>
      <PageTitle kicker="Грешка 404" title="Страницата не е намерена">
        Адресът може да е сгрешен или страницата да е преместена.
      </PageTitle>
      <Link to="/" className="btn btn--primary">Към началната страница</Link>
    </>
  );
}
