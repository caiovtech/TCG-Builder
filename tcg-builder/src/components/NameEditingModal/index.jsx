import './name-editing-modal.css';

export function NameEditingModal({ onClose }) {
    return (
        <>
            <div className="name-editing-modal">
                <div className="name-editing-modal-close-btn-container">
                    <button
                        className="name-editing-modal-close-btn"
                        onClick={onClose}
                    >
                        X
                    </button>
                </div>

                <input
                    type="text"
                    placeholder="Digite aqui o nome do card"
                    className="name-editing-modal-input"
                />

                <button
                    className="name-editing-modal-confirm-btn"
                    type="button"
                >
                    Salvar
                </button>
            </div>
        </>
    );
}
