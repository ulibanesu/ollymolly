import { motion } from "framer-motion";
import { Magnetic, ease } from "../lib/fx";

type LogoProps = {
  variant?: "white" | "black" | "color";
  className?: string;
};

export function Logo({ className = "h-24 w-auto" }: LogoProps) {
  return (
    <span className="logo-mark h-full">
      <Magnetic strength={0.32} className="h-full">
        <motion.span
          className="logo-mark-inner block h-full"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.45, ease }}
        >
          <img
            src="/images/brand/logo-water.png"
            alt="Olly Molly"
            className={`logo-mark-img ${className}`}
          />
        </motion.span>
      </Magnetic>
    </span>
  );
}
