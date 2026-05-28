"use client";

import React from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

import { Toaster, toast } from "sonner";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },

  show: {
    opacity: 1,

    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  show: {
    opacity: 1,
    y: 0,
  },
};

export default function Form() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const sendEmail = async (params) => {
    const toastId = toast.loading(
      "Transmitting message through AI network..."
    );

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_SERVICE_ID,
        process.env.NEXT_PUBLIC_TEMPLATE_ID,
        params,
        process.env.NEXT_PUBLIC_PUBLIC_KEY
      );

      toast.success(
        "Message transmitted successfully!",
        {
          id: toastId,
        }
      );

      reset();

    } catch (error) {

      console.log(error);

      toast.error(
        "Transmission failed. Please try again later.",
        {
          id: toastId,
        }
      );
    }
  };

  const onSubmit = (data) => {
    const templateParams = {
      to_name: "Eshank Ryshabh",

      from_name: data.name,

      from_email: data.email,

      message: data.message,
    };

    sendEmail(templateParams);
  };

  return (
    <>
      <Toaster richColors />

      <motion.form
        variants={container}
        initial="hidden"
        animate="show"
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md w-full flex flex-col items-center justify-center space-y-5"
      >

        {/* NAME */}
        <motion.input
          variants={item}
          type="text"
          placeholder="Your Name"
          {...register("name", {
            required: "Name is required",

            minLength: {
              value: 3,
              message: "Minimum 3 characters required",
            },
          })}
          className="
          w-full p-3 rounded-xl
          bg-black/30
          border border-accent/30
          backdrop-blur-md
          text-foreground
          focus:outline-none
          focus:ring-2 focus:ring-accent/50
          "
        />

        {errors.name && (
          <span className="self-start text-accent text-sm">
            {errors.name.message}
          </span>
        )}

        {/* EMAIL */}
        <motion.input
          variants={item}
          type="email"
          placeholder="Your Email"
          {...register("email", {
            required: "Email is required",
          })}
          className="
          w-full p-3 rounded-xl
          bg-black/30
          border border-accent/30
          backdrop-blur-md
          text-foreground
          focus:outline-none
          focus:ring-2 focus:ring-accent/50
          "
        />

        {errors.email && (
          <span className="self-start text-accent text-sm">
            {errors.email.message}
          </span>
        )}

        {/* MESSAGE */}
        <motion.textarea
          variants={item}
          rows={6}
          placeholder="Your Message"
          {...register("message", {
            required: "Message is required",

            minLength: {
              value: 20,
              message: "Message should contain at least 20 characters",
            },

            maxLength: {
              value: 500,
              message: "Message should be less than 500 characters",
            },
          })}
          className="
          w-full p-3 rounded-xl
          bg-black/30
          border border-accent/30
          backdrop-blur-md
          text-foreground
          focus:outline-none
          focus:ring-2 focus:ring-accent/50
          "
        />

        {errors.message && (
          <span className="self-start text-accent text-sm">
            {errors.message.message}
          </span>
        )}

        {/* BUTTON */}
        <motion.button
          variants={item}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="
          px-8 py-4 rounded-xl
          bg-accent
          text-black
          font-bold
          hover:shadow-lg
          transition-all duration-300
          "
        >

          Transmit Message

        </motion.button>

      </motion.form>
    </>
  );
}