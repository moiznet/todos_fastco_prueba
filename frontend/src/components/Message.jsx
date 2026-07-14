function Message({ text, type }) {
  if (!text) return null;
  return <div className={`message message--${type}`}>{text}</div>;
}

export default Message;
