

import BooksList from '../components/BooksList';


const Home = () => {
  return (
    <main className="Layout">
      <div className="Hero">
        <p className="Eyebrow">Een wereld tussen twee kaften</p>
        <h1>Verhalen die je bijblijven.</h1>
        <p className="HeroText">
          Van magische avonturen tot spannende klassiekers — vind je volgende favoriet.
        </p>
      </div>
      <BooksList />
    </main>
  );
};

export default Home;

