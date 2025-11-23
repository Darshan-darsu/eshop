import ColorSelector from "./components/color-selector";
import { useForm } from "react-hook-form";
import Input from "./components/input";
import CustomSpecification from "./components/custom-specifications";
import CustomProperties from "./components/custom-properties";
import RichTextEditor from "./components/rich-text-editor";
import SizeSelector from "./components/size-selector";

function App() {
  const {
    register,
    control,
    formState: { errors },
  } = useForm();
  return (
    <div className="bg-black">
      <ColorSelector control={control} errors={errors} />
      <div className="mt-4" />
      <Input
        label="Brand *"
        placeholder="Apple"
        className="border-gray-700"
        {...register("brand")}
      />

      <CustomSpecification control={control} errors={errors}/>
      <CustomProperties control={control}/>
      <RichTextEditor value={"hello"} onChange={()=>{}}/>
        <SizeSelector  control={control} errors={errors}/>
    </div>
  );
}

export default App;
