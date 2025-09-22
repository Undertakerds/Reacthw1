export default function Button({ text = "Click me", type = "button", onClick }) {
  return (
    <button type={type} onClick={onClick} className="btn">
      {text}
    </button>
  );
}