import React from 'react';

// Строго описываем пропсы
interface CardProps {
    // Картинка опциональна (может не быть)
    image?: {
        src: string;
        alt?: string;
    };
    // children обязателен, это всё, что будет между <Card> и </Card>
    children: React.ReactNode;
}

export default function Card({ image, children }: CardProps) {
    return (
        // Классы Bootstrap 5
        <div className="card" style={{ width: '18rem', margin: '20px' }}>

            {/* Отрисовываем картинку, только если она была передана в пропсы */}
            {image && (
                <img
                    src={image.src}
                    className="card-img-top"
                    alt={image.alt || 'Изображение карточки'}
                />
            )}

            <div className="card-body">
                {/* Сюда "провалится" весь HTML, который мы напишем внутри компонента */}
                {children}
            </div>

        </div>
    );
}