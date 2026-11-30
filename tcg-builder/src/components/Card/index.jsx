import { useRef } from 'react';
import './card-style.css';
import star from '../../assets/star.png';
import cardIllustration from '../../assets/TGC-Builder-cover.jpg';
import Dialog from '../Name-Dialog';

const cardName = '';
const cardIllustrationUrl = '';
const cardAtk = 2500;
const cardDef = 1000;

function Card() {
    const nameRef = useRef(null);

    const openNameChanger = () => {
        nameRef.current.showModal();
    };

    return (
        <>
            <div className="card-container">
                {/* Nome e ranking do card */}
                <div className="card-info">
                    {/* Nome do card */}
                    <button onClick={openNameChanger}>
                        <p>{cardName ? cardName : 'Nome'}</p>
                    </button>

                    <Dialog ref={nameRef} />

                    {/* Ranking do card */}
                    <button className="card-ranking">
                        <p>7</p>
                        <img
                            src={star}
                            alt="Estrela indicativa de nível da carta"
                        />
                    </button>
                </div>

                {/* Ilustração do card */}
                <button className="card-illustration">
                    <img
                        src={
                            cardIllustrationUrl
                                ? cardIllustrationUrl
                                : cardIllustration
                        }
                        alt=""
                    />
                </button>

                {/* Efeitos do card */}
                <button className="card-effects"></button>

                {/* Ataque e defesa do card */}
                <button className="card-attributes">
                    <p>{cardAtk}ATK</p>
                    <p>/</p>
                    <p>{cardDef}DEF</p>
                </button>
            </div>
        </>
    );
}

export default Card;
