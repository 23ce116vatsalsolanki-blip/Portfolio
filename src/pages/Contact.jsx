import useTheme from "../hooks/useTheme";

function Contact() {
  const { theme } = useTheme();

  return (
    <section className={`contact ${theme}`}>
      <div className="container">
        <h1>Contact Me</h1>

        <p className="section-text">
          If you would like to get in touch, feel free to send me a message.
        </p>

        <div className="contact-info">
          <h3>Email</h3>
          <p>
            <a href="mailto:yourmail@gmail.com">vatsalsolanki72@gmail.com</a>
          </p>

          <h3>Phone</h3>
          <p>
            <a href="tel:+919876543210">+91 93165 21943</a>
          </p>

          <h3>Location</h3>
          <p>Rajkot,Gujarat</p>
        </div>

        <form className="contact-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Enter your name" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <input type="text" placeholder="Enter subject" />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea rows="2" placeholder="Write your message..."></textarea>
          </div>

          <button type="submit" className="btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
