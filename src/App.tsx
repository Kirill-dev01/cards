import React from 'react';
import Card from './components/Card';

function App() {
  return (
    // Обертка Bootstrap для центрирования
    <div className="container d-flex flex-column align-items-center mt-5">

      {/* Карточка 1: С картинкой */}
      <Card
        image={{
          src: 'https://placehold.co/300x200/cccccc/ffffff?text=Image+cap',
          alt: 'Cap image'
        }}
      >
        <h5 className="card-title">Card title</h5>
        <p className="card-text">
          Some quick example text to build on the card title and make up the bulk of the card's content.
        </p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </Card>


      {/* Карточка 2: Без картинки (проп image не передаем) */}
      <Card>
        <h5 className="card-title">Special title treatment</h5>
        <p className="card-text">
          With supporting text below as a natural lead-in to additional content.
        </p>
        <a href="#" className="btn btn-primary">Go somewhere</a>
      </Card>

    </div>
  );
}

export default App;