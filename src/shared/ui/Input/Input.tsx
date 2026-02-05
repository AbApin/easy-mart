import { cn } from "@/shared/lib";
import {
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import styles from "./Input.module.scss";
import Button from "../Button/Button";
import ShowIcon from "@/shared/assets/icons/Show.svg?react";
import HideIcon from "@/shared/assets/icons/Hide.svg?react";

type HTMLInputType = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange">;

interface InputProps extends HTMLInputType {
  className?: string;
  value?: string;
  disabled?: boolean;
  rounded?: boolean;
  Icon?: ReactNode;
  onChange?: (value: string) => void;
}

export const Input = (props: InputProps) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [focus, setFocus] = useState<boolean>(false);
  const [blur, setBlur] = useState<boolean>(false);

  const {
    className,
    value,
    Icon,
    onChange,
    rounded = false,
    disabled = false,
    type = "text",
    ...rest
  } = props;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  const handleFocus = () => {
    setFocus(true);
  };

  const handleBlur = () => {
    setBlur(true);
  };

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div
      className={cn(styles.inputContainer, className, {
        [styles.rounded]: rounded,
        [styles.disabled]: disabled,
        [styles.focus]: focus,
        [styles.blur]: blur,
      })}
    >
      {Icon}
      <input
        {...rest}
        type={showPassword && type === "password" ? "text" : type}
        value={value}
        disabled={disabled}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleChange}
        className={cn(styles.input, {
          [styles.disabled]: disabled,
        })}
      />

      {type === "password" && (
        <Button
          type="button"
          theme="ghost"
          className={styles.toggleVisibility}
          onClick={togglePassword}
        >
          {showPassword ? <HideIcon /> : <ShowIcon />}
        </Button>
      )}
    </div>
  );
};
