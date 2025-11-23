import React, { forwardRef } from "react";

type BaseProps = {
  label?: string;
  type?: "text" | "number" | "password" | "email" | "textarea";
  className?: string;
};

type InputProps = BaseProps & React.InputHTMLAttributes<HTMLInputElement>;
type TextareaProps = BaseProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

type Props = InputProps | TextareaProps;

const Input = forwardRef<HTMLInputElement | HTMLTextAreaElement, Props>((props, ref) => {
  const { label, type = "text", className = "", ...rest } = props as Props;
  const commonClass = `w-full border outline-none border-gray-700 bg-transparent p-2 rounded-md text-white ${className}`;

  return (
    <div className="w-full">
      {label && <label className="block font-semibold text-gray-300 mb-1">{label}</label>}
      {type === "textarea" ? (
        <textarea
          ref={ref as React.Ref<HTMLTextAreaElement>}
          className={commonClass}
          {...(rest as TextareaProps)}
        />
      ) : (
        <input
          type={type as string}
          ref={ref as React.Ref<HTMLInputElement>}
          className={commonClass}
          {...(rest as InputProps)}
        />
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
export { Input };