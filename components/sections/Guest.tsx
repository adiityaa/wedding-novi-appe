"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { forwardRef } from "react";

type GreetingProps = {
  onOpen?: () => void;
  guestName?: string;
};

const Greeting = forwardRef<HTMLDivElement, GreetingProps>(
  ({ onOpen, guestName = "Tamu Undangan" }, ref) => {
    return (
      <section
        className="greeting section-panel"
        aria-labelledby="greeting-title"
      >
        <motion.div
          className="greeting-inner"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="eyebrow">Kepada Yang Terhormat,</p>

          <h2 className="greeting-guest">
            <em>{guestName}</em>
          </h2>
        </motion.div>

        <button
          className="cover-arrow"
          onClick={onOpen}
          aria-label="Next section"
        >
          <ChevronDown size={25} />
        </button>
      </section>
    );
  },
);

Greeting.displayName = "Greeting";

export default Greeting;
