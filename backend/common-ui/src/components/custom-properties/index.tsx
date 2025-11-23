import React, { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import Input from "../input";
import { Plus, X } from "lucide-react";

const CustomProperties = ({ control }: any) => {
  const [properties, setPropeties] = useState<{ label: string; values: string[] }[]>([]);
  const [newLabel, setNewLabel] = useState("");
  const [newValue, setNewValue] = useState("");

  // ✅ Sync properties to form field when they change
  useEffect(() => {
    // This effect will be handled via field.onChange later
  }, [properties]);

  return (
    <div>
      <div className="flex flex-col gap-3">
        <Controller
          name="customProperties"
          control={control}
          render={({ field }) => {
            // ✅ Now we can safely trigger field.onChange here
            // eslint-disable-next-line react-hooks/rules-of-hooks
            useEffect(() => {
              field.onChange(properties);
            }, [properties]);

            const addPropetry = () => {
              if (!newLabel.trim()) return;
              setPropeties([...properties, { label: newLabel, values: [] }]);
              setNewLabel("");
            };

            const addValue = (index: number) => {
              if (!newValue.trim()) return;
              const updated = [...properties];
              updated[index].values.push(newValue);
              setPropeties(updated);
              setNewValue("");
            };

            const removeProperty = (index: number) => {
              setPropeties(properties.filter((_, i) => i !== index));
            };

            return (
              <div className="mt-2">
                <label className="block font-semibold text-gray-300 mb-1">
                  Custom Properties
                </label>
                <div className="flex flex-col gap-3">
                  {properties.map((property, index) => (
                    <div
                      key={index}
                      className="border border-gray-700 p-3 rounded-lg bg-gray-900"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium">{property.label}</span>
                        <button type="button" onClick={() => removeProperty(index)}>
                          <X size={18} className="text-red-500" />
                        </button>
                      </div>

                      {/* Add new value */}
                      <div className="flex items-center mt-2 gap-2">
                        <input
                          type="text"
                          className="border outline-none border-gray-700 bg-gray-800 p-2 rounded-md text-white w-full"
                          placeholder="Enter Value..."
                          value={newValue}
                          onChange={(e) => setNewValue(e.target.value)}
                        />
                        <button
                          type="button"
                          className="px-3 py-1 bg-blue-500 rounded-md text-white"
                          onClick={() => addValue(index)}
                        >
                          Add
                        </button>
                      </div>

                      {/* Display existing values */}
                      <div className="flex flex-wrap gap-2 mt-2">
                        {property.values.map((value, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-gray-700 text-white rounded-md text-sm"
                          >
                            {value}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Add new property */}
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      placeholder="Enter property label (e.g. Material, Warranty)"
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                    />
                    <button
                      type="button"
                      className="px-3 py-2 bg-blue-500 rounded-md text-white flex items-center"
                      onClick={addPropetry}
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
};

export default CustomProperties;
export { CustomProperties };
