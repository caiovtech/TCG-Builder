import styles from './card-style.module.css';
import { useState } from 'react';
import star from '../../assets/star.png';
import cardIllustration from '../../assets/TGC-Builder-cover.jpg';
import { NameEditingModal } from '../NameEditingModal';

function Card() {
    const [cardName, setCardName] = useState('');
    const [cardRating, setCardRating] = useState(0);
    const [cardIllustrationUrl, setCardIllustrationUrl] = useState('');
    const [cardEffects, setCardEffects] = useState('');
    const [cardAtk, setCardAtk] = useState(0);
    const [cardDef, setCardDef] = useState(0);

    const [isNameModalOpen, setIsNameModalOpen] = useState(false);

    return (
        <>
            <div className={styles['card-container']}>
                {/* Nome e ranking do card */}
                <div className={styles['card-info']}>
                    {/* Nome do card */}
                    <button
                        className={styles['card-name']}
                        onClick={() => setIsNameModalOpen(true)}
                    >
                        <p>{cardName ? cardName : 'Nome'}</p>
                    </button>

                    {isNameModalOpen && (
                        <NameEditingModal
                            onClose={() => setIsNameModalOpen(false)}
                        />
                    )}

                    {/* Ranking do card */}
                    <button className={styles['card-ranking']}>
                        <p>{cardRating ? cardRating : 0}</p>
                        <img
                            src={star}
                            alt="Estrela indicativa de nível da carta"
                        />
                    </button>
                </div>

                {/* Ilustração do card */}
                <button className={styles['card-illustration']}>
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
                <button className={styles['card-effects']}>
                    <p>{cardEffects ? cardEffects : 'Efeitos'}</p>
                </button>

                {/* Ataque e defesa do card */}
                <button className={styles['card-attributes']}>
                    <p>{cardAtk !== '' ? cardAtk : '0000'}ATK</p>
                    <p>/</p>
                    <p>{cardDef !== '' ? cardDef : '0000'}DEF</p>
                </button>
            </div>
        </>
    );
}

export default Card;
