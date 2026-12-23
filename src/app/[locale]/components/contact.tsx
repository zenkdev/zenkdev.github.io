"use client";

import { FormEvent, useState } from "react";
import { useIntl } from "react-intl";

export default function Contact() {
  const intl = useIntl();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name && email && message) {
      fetch(
        "https://api.telegram.org/bot" +
          process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN +
          "/sendMessage",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID,
            text: name + "(" + email + ")\n" + message,
          }),
        }
      )
        .catch((error) => {
          console.error("Error sending message:", error);
        })
        .finally(() => {
          setName("");
          setEmail("");
          setMessage("");
        });
    }
  };

  return (
    <section className="border-t border-text/15 py-16 sm:py-24 lg:py-28" id="contact">
      <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
        <div>
        <h2 className="font-serif text-4xl font-semibold tracking-tight text-text sm:text-6xl">
          {intl.formatMessage({ id: "contact_title" })}
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-text/65">
          {intl.formatMessage({ id: "contact_description" })}
        </p>
        </div>
        <form className="w-full" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-x-5">
            <div>
              <label
                className="block text-sm font-medium text-text/70"
                htmlFor="name"
              >
                {intl.formatMessage({ id: "contact_name_label" })}
              </label>
              <div className="mt-1">
                <input
                  autoComplete="name"
                  className="text-input w-full"
                  required
                  id="name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label
                className="block text-sm font-medium text-text/70"
                htmlFor="email"
              >
                {intl.formatMessage({ id: "contact_email_label" })}
              </label>
              <div className="mt-1">
                <input
                  autoComplete="email"
                  className="text-input w-full"
                  required
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label
                className="block text-sm font-medium text-text/70"
                htmlFor="message"
              >
                {intl.formatMessage({ id: "contact_message_label" })}
              </label>
              <div className="mt-1">
                <textarea
                  className="text-input w-full"
                  required
                  id="message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>
            </div>
          </div>
          <div className="mt-6 sm:col-span-2">
            <button className="terminal-button" type="submit">
              {intl.formatMessage({ id: "contact_submit_button" })}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
