import ArrowButton from '../components/ArrowButton.jsx';

export default function NotFound() {
  return (
    <section className="page container notfound">
      <h1 className="title">This page doesn’t exist.</h1>
      <ArrowButton label="Go to home page" to="/" />
    </section>
  );
}
