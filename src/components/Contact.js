import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Button, Form, Container } from "react-bootstrap";
import { FaEnvelope } from "react-icons/fa";
import Alert from "react-bootstrap/Alert";

export default function Contact() {
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [variant, setVariant] = useState("success");

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setMessage("");

    emailjs
      .sendForm(
        "service_4fnizee",
        "template_2dgftio",
        form.current,
        "YBRhUKHFWdw9JK-dL"
      )
      .then(
        () => {
          setVariant("success");
          setMessage("Votre message a été envoyé avec succès ✅");
          form.current.reset();
          setSending(false);

          setTimeout(() => setMessage(""), 2000);
        },
        () => {
          setVariant("danger");
          setMessage("Erreur lors de l’envoi ❌ Veuillez réessayer.");
          setSending(false);

          setTimeout(() => setMessage(""), 2000);
        }
      );
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="contact-section"
    >
      <Container>
        <h2 className="contact-title text-center mb-4">
          <FaEnvelope className="me-2" />
          Let's <span>Collaborate</span>
        </h2>

        {message && (
          <Alert
            variant={variant}
            className="text-center sent-message"
          >
            {message}
          </Alert>
        )}

        <Form ref={form} onSubmit={sendEmail} className="contact-form mx-auto">
          <Form.Group className="mb-3">
            <Form.Control
              type="text"
              name="name"
              placeholder="Votre nom"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control
              type="email"
              name="email"
              placeholder="Votre email"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control
              as="textarea"
              name="message"
              placeholder="Votre message"
              required
              rows={5}
            />
          </Form.Group>
          <div className="text-center">
            <Button variant="primary" type="submit" disabled={sending}>
              {sending ? "Envoi..." : "Envoyer"}
            </Button>
          </div>
        </Form>


       
      </Container>
    </motion.section>
  );
}
