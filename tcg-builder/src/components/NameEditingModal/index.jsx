import styles from './name-editing-modal.module.css';

export function NameEditingModal({ onClose }) {
    return (
        <>
            <div className={styles['name-editing-modal']}>
                <div
                    className={styles['name-editing-modal-close-btn-container']}
                >
                    {/* Botão de fechar modal */}
                    <button
                        className={styles['name-editing-modal-close-btn']}
                        onClick={onClose}
                    >
                        X
                    </button>
                </div>

                {/* Input para nome */}
                <input
                    type="text"
                    placeholder="Digite aqui o nome do card"
                    className={styles['name-editing-modal-input']}
                />

                {/* Botão para salvar */}
                <button
                    className={styles['name-editing-modal-confirm-btn']}
                    type="button"
                >
                    Salvar
                </button>
            </div>
        </>
    );
}
