import Card from "./Card";
import Button from "./Button";
import Modal from "./Modal";
import "./Messages.css";

interface ConfirmMessageProps {
  title: string;
  message: string;
  cancelText: string;
  confirmText: string;
  onCancel: () => void;
  onConfirm: () => void;
  onClose?: () => void;
}

const ConfirmMessage: React.FC<ConfirmMessageProps> = (props) => {
  return (
    <Modal onClose={props.onClose}>
      <div className="backdrop" onClick={props.onCancel} />
      <Card className="modal">
        <header className="header">
          <h2>{props.title}</h2>
        </header>
        <div className="content">
          <p>{props.message}</p>
        </div>
        <footer className="actions">
          <div className="actions-container">
            <Button onClick={props.onCancel}>{props.cancelText}</Button>
            <Button onClick={props.onConfirm}>{props.confirmText}</Button>
          </div>
        </footer>
      </Card>
    </Modal>
  );
};

export default ConfirmMessage;