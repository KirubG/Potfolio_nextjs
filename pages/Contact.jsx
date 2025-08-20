"use client";
import { WorldMap } from "@/components/ui/world-map";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

const Contact = () => {
  let router = useRouter();
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_f6i03dc",
        "template_vthwiug",
        {
          name: form.name, // matches {{name}}
          email: form.email, // matches {{email}}
          message: form.message, // matches {{message}}
        },
        "yobCmdhJ1G88YXtTK"
      )
      .then(() => {
        setLoading(false);
        router.push("/thank-you");
        setForm({
          name: "",
          email: "",
          message: "",
        });
      })
      .catch((error) => {
        setLoading(false);
        console.log(error);
        alert("Something went wrong");
      });
  };

  const inputVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <div id="contact" className="flex flex-col">
      {/* Intro */}
      <div className="mx-10 md:mx-20">
        <h1 className="font-ia-extrabold text-4xl text-center sm:text-5xl text-secondary my-8">
          Contact Me
        </h1>
        <p className="text-lg md:text-xl text-center text-white font-ia leading-relaxed">
          Wherever you are, I’m interested in connecting! Whether you have a
          question, a project idea, or just want to say hello, I’d love to hear
          from you. Feel free to reach out through the form below or via email,
          and I’ll get back to you as soon as possible.
        </p>
      </div>

      {/* World Map */}
      <div className="h-72 md:h-96 w-full mt-6">
        <WorldMap
          lineColor="#0ea5e9"
          dots={[
            {
              start: { lat: 64.2008, lng: -149.4937 },
              end: { lat: -8.03, lng: 38.74 },
            },
            {
              start: { lat: -15.7975, lng: -47.8919 },
              end: { lat: -8.03, lng: 38.74 },
            },
            {
              start: { lat: 51.5074, lng: -0.1278 },
              end: { lat: -8.03, lng: 38.74 },
            },
            {
              start: { lat: 28.6139, lng: 77.209 },
              end: { lat: -8.03, lng: 38.74 },
            },
          ]}
        />
      </div>

      {/* Form */}
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-200 via-transparent to-primary-300">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full max-w-lg bg-white/10 backdrop-blur-md p-10 rounded-3xl shadow-xl shadow-black/40"
        >
          <h1 className="font-ia-extrabold text-2xl text-white text-center mb-8">
            Get in touch
          </h1>

          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-6"
          >
            {/* Name */}
            <motion.label
              variants={inputVariants}
              initial="hidden"
              whileInView="visible"
              custom={0}
              htmlFor="name"
              className="flex flex-col gap-2"
            >
              <span className="text-white font-semibold text-lg">
                Your Name
              </span>
              <input
                type="text"
                name="name"
                id="name"
                value={form.name}
                onChange={handleChange}
                placeholder="What's your name?"
                required
                className="w-full bg-transparent border border-gray-500 py-3 px-5 
                     placeholder:text-gray-300 text-white rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     hover:border-blue-400 transition-all duration-300"
              />
            </motion.label>

            {/* Email */}
            <motion.label
              variants={inputVariants}
              initial="hidden"
              whileInView="visible"
              custom={1}
              htmlFor="email"
              className="flex flex-col gap-2"
            >
              <span className="text-white font-semibold text-lg">
                Your Email
              </span>
              <input
                type="email"
                name="email"
                id="email"
                value={form.email}
                onChange={handleChange}
                placeholder="What's your email?"
                required
                className="w-full bg-transparent border border-gray-500 py-3 px-5 
                     placeholder:text-gray-300 text-white rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     hover:border-blue-400 transition-all duration-300"
              />
            </motion.label>

            {/* Message */}
            <motion.label
              variants={inputVariants}
              initial="hidden"
              whileInView="visible"
              custom={2}
              htmlFor="message"
              className="flex flex-col gap-2"
            >
              <span className="text-white font-semibold text-lg">
                Your Message
              </span>
              <textarea
                name="message"
                id="message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                placeholder="What do you want to say?"
                required
                className="w-full bg-transparent border border-gray-500 py-3 px-5 
                     placeholder:text-gray-300 text-white rounded-xl
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                     hover:border-blue-400 transition-all duration-300 resize-none"
              />
            </motion.label>

            {/* Submit button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-fit relative bg-blue-600 hover:bg-blue-700 active:bg-blue-800 py-3 px-10 self-center
                   text-white font-bold shadow-lg shadow-blue-500/30 rounded-2xl 
                   transition-all duration-300 group"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    ></path>
                  </svg>
                  Sending...
                </span>
              ) : (
                "Send"
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
