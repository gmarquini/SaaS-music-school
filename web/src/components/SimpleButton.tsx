import type React from "react";
import "../styles/simpleButton.css";

type SimpleButtonProps = {
  children: React.ReactNode;
  onClick: () => void;
};

export function SimpleButton({ children, onClick }: SimpleButtonProps) {
  return (
    <button className="simple-button" onClick={onClick}>
      {children}
    </button>
  );
}
