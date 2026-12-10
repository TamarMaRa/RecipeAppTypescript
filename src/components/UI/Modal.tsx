import ReactDOM from "react-dom";

const Backdrop: React.FC<{ onClose?: () => void }> = (props) => {
  return <div onClick={props.onClose} />;
};

const ModalOverlay: React.FC<{ children: React.ReactNode }> = (props) => {
  return <div>{props.children}</div>;
};

const portalElement: HTMLElement = document.getElementById("overlays")!;

const Modal: React.FC<{ onClose?: () => void; children: React.ReactNode }> = (props) => {
  return (
    <>
      {ReactDOM.createPortal(
        <Backdrop onClose={props.onClose} />,
        portalElement,
      )}
      {ReactDOM.createPortal(
        <ModalOverlay>{props.children}</ModalOverlay>,
        portalElement,
      )}
    </>
  );
};

export default Modal;
