import { Plus } from "lucide-react";
import { useState } from "react";
import { Controller } from "react-hook-form";

const defaultColor = [
  "#000000", //Black
  "#ffffff", //White
  "#ff0000", //Red
  "#00ff00", //Green
  "#0000ff", //Blue
  "#ffff00", // yellow
  "#ff00ff", //Magenta
  "#00ffff", //Cyan
];

const ColorSelector = ({ control, errors }: any) => {
  const [customColor, setCustomColor] = useState<string[]>([]);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [newColor, setNewColor] = useState("#ffffff");
  return (
    <div className="mt-2">
      <label className="block font-semibold text-gray-300 mb-1">Colors</label>
      <Controller
        name="colors"
        control={control}
        render={({ field }) => (
          <div className="flex gap-3 flex-wrap ">
            {[...defaultColor, ...customColor].map((color) => {
              const isSelected = (field.value || []).includes(color);
              const isLightColor = ["#ffffff", "ffff00"].includes(color);
              return (
                <button
                  type="button"
                  key={color}
                  onClick={() =>
                    field.onChange(
                      isSelected
                        ? field.value.filter((c: string) => c !== color)
                        : [...(field.value || []), color]
                    )
                  }
                  className={`w-8 h-8 rounded-md p-2 my-1 flex items-center justify-center border-2  transition ${
                    isSelected
                      ? "scale-110 border-white "
                      : "border-gray-600"
                  } ${isLightColor ? "border-gray-600" : ""}`}
                  style={{ background: color }}
                />
              );
            })}
            <button
              type="button" // Use 'button' if it's not submitting a form
              className="w-8 h-8 p-2 my-1  flex items-center justify-center rounded-full border-2 border-gray-500 z-20 transition"
              onClick={() => setShowColorPicker(!showColorPicker)}
            >
              <Plus size={16} color="white" />
            </button>
            {/* Color Picker */}
            {showColorPicker && (
              <div className="relative flex items-center gap-2">
                <input
                  type="color"
                  value={newColor}
                  onChange={(e) => setNewColor(e.target.value)}
                  className="w-10 h-10 p-0 border-none cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => {
                    setCustomColor([...customColor, newColor]);
                    setShowColorPicker(false);
                  }}
                  className="px-3 py-1 bg-gray-700 z-100 text-white rounded-md text-sm"
                >
                  Add
                </button>
              </div>
            )}
          </div>
        )}
      />
      
    </div>
  );
};
export default ColorSelector;
export { ColorSelector };
