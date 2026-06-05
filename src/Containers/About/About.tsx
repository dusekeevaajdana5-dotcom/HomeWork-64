import "./About.css"

const About = () => {
    return (
        <div className="advice">
            <p className="advice-text">
                Ставить себе цели, двигаться к ним шаг за шагом, стремиться к знаниям.
                Самое важное – постоянно набираться опыта и знаний. И обязательно верить
                в себя!
            </p>
            <p className="inner-text">
                совет всем любителям яхтинга от<a href="#" className="advice-link">
                Коллина Трейси</a>
            </p>
        </div>
    );
};

export default About;