export default function Banner({ img, title, text, children }) {
  return (
    <section className="banner">
      <img src={img} alt="" />
      <div><h1>{title}</h1>{text && <p>{text}</p>}{children}</div>
    </section>
  );
}
