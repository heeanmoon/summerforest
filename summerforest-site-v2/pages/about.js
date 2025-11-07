import Header from '../components/Header';
import Footer from '../components/Footer';

export default function About() {
  return (
    <>
      <Header />
      <main className="container">
        <h2>ABOUT</h2>
        <p>여기에 자기소개, 브랜드 철학, 혹은 작업 방향성을 적으세요.</p>
      </main>
      <Footer />
    </>
  );
}
