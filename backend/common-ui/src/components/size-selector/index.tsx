import React from "react";
import { Controller, Control, FieldErrors } from "react-hook-form";

const SIZES = ["xs", "s", "m", "l", "xl", "xxl", "3xl"] as const;

type SizeSelectorProps = {
  control: Control<any>;
  errors?: FieldErrors;
  label?: string;
};

const SizeSelector: React.FC<SizeSelectorProps> = ({
  control,
  errors,
  label = "Select Size",
}) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-medium text-sm">{label}</label>

      <Controller
        name={"sizes"}
        control={control}
        rules={{ required: "Size is required" }}
        render={({ field }) => (
          <div className="flex flex-wrap gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => field.onChange(size)}
                className={`
                  px-3 py-1 rounded-lg border text-sm 
                  ${field.value === size
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-700 border-gray-300"}
                `}
              >
                {size.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      />

      {errors.sizes && (
        <p className="text-red-500 text-xs">
          {(errors.sizes.message as string) || "Invalid size"}
        </p>
      )}
    </div>
  );
};

export default SizeSelector;
export {SizeSelector}
