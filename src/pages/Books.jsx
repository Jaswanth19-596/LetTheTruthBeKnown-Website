import { useRateLimit } from '../context/RateLimitContext';
import TextToSpeech from '../components/TextToSpeech';
import { additionalBooks } from '../data/books';
import './Books.css';

const Books = () => {
  const { checkAndRegister } = useRateLimit();
  const checkPdfAccess = (event) => {
    if (!checkAndRegister('pdf_download')) event.preventDefault();
  };

  return (
    <div className="books-page">
      <header className="books-intro">
        <h1>Books</h1>
        <p>Explore books for Bible study, Christian growth, and ministry.</p>
        <TextToSpeech inline />
      </header>
      <section className="books-library" aria-label="Book library">
        <p className="books-note">Use your King James Bible alongside your studies. Reading opens a PDF in a new tab.</p>
        {additionalBooks.length ? (
          <ul className="books-list">
            {additionalBooks.map((book) => (
              <li className="books-entry" key={book.id}>
                {book.image && <img className="books-cover" src={book.image} alt={`Cover of ${book.title}`} loading="lazy" />}
                <div className="books-details">
                  <h2>{book.title}</h2>
                  {book.author && <p>By {book.author}</p>}
                  {book.description && <p>{book.description}</p>}
                </div>
                <div className="books-actions">
                  {book.pdf ? (
                    <>
                      <a className="books-read" href={book.pdf} target="_blank" rel="noopener noreferrer"
                        onClick={checkPdfAccess} aria-label={`Read ${book.title} (PDF, opens in a new tab)`}>Read PDF</a>
                      <a href={book.pdf} download onClick={checkPdfAccess}
                        aria-label={`Download ${book.title} (PDF)`}>Download PDF</a>
                    </>
                  ) : <span>Available soon</span>}
                </div>
              </li>
            ))}
          </ul>
        ) : <p>New books are being prepared. Please check back soon.</p>}
      </section>
    </div>
  );
};

export default Books;
