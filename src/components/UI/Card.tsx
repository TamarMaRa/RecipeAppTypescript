import "./Card.css";

interface CardProps {
  className?: string;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = (props) => {
  return <div className={`card ${props.className}`}>{props.children}</div>;
};

export default Card;
