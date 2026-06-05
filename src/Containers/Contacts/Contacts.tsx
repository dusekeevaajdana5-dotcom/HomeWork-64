import {Link} from "react-router-dom";

const Contacts = () => {
    return (
        <div className="block-2 column-gap-4">
            <div className="info">
                <div className="inner-info">Контакты</div>
                <div>Адрес:г. Бишкек, Токтоналиева 8/2</div>
                <Link className="phone" to="/">Телефон: +996 (555) 86 77 66</Link>
                <div>hello@attractor-school.com</div>
            </div>
        </div>
    );
};

export default Contacts;