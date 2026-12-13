import { Link } from 'react-router-dom';

type Props = { title: string; text: string; linkTo: string; linkText: string };

export function Message({ title, text, linkTo, linkText }: Props) {
  return (
    <section className="message">
      <h1>{title}</h1>
      <p>{text}</p>
      <Link to={linkTo}>{linkText}</Link>
    </section>
  );
}
