import {Link} from "react-router-dom";

const Contacts = () => {
    return (
        <div className="block-2 column-gap-4">
            <div className="info">
                <div className="inner-info">Контакты</div>
                <div>Адрес:г. Сочи, ул. Бзугу, 9</div>
                <Link className="phone" to="/">Телефон: 8 (622) 62-05-63</Link>
                <div>E-mail: yachtclub-sochi@mail.ru</div>
            </div>
        </div>
    );
};

export default Contacts;