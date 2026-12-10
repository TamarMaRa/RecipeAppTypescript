import Card from "./Card";
import Button from "./Button";
import Modal from "./Modal";
import "./Messages.css";

interface ErrorMessageProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onClose?: () => void;
}
  
const ErrorMessage: React.FC<ErrorMessageProps> = (props) => {
  return (
    <Modal onClose={props.onClose}>
      <div className="backdrop" onClick={props.onConfirm} />
      <Card className="modal">
        <header className="header">
          <h2>{props.title}</h2>
        </header>
        <div className="content">
          <p>{props.message}</p>
        </div>
        <footer className="actions">
          <Button onClick={props.onConfirm}>Okay</Button>
        </footer>
      </Card>
    </Modal>
  );
};

export default ErrorMessage;
