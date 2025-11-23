"use client";
import ImagePlaceHolder from "@/app/shared/components/image-placeholder";
import { X, ChevronRight, Wand } from "lucide-react";
import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  ColorSelector,
  Input,
  CustomSpecification,
  CustomProperties,
  RichTextEditor,
  SizeSelector,
} from "common-ui";
import { Controller } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/utils/axiosinstance";
import Image from "next/image";
import { enhancements } from "@/app/utils/aiehancement";
import { useRouter } from "next/navigation";

interface uploadeImage {
  fileId: string;
  file_url: string;
}

const CreateProduct = () => {
  const {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [openImageModal, setOpenImageModal] = useState(false);
  const [isChanged, SetIsChanged] = useState<(File | null)[]>([null]);
  const [loading, setLoading] = useState(false);
  const [activeEffect, setActiveEffect] = useState<string | null>(null);
  const [picLoading, setPicLoading] = useState(false);
  const [images, setImages] = useState<(uploadeImage | null)[]>([null]);
  const [processing,setProcessing]=useState(false)
  const [selectedImage, setSelectedImage] = useState("");

  const router=useRouter();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      try {
        const res = await axiosInstance.get("/product/api/get-categories");
        return res.data;
      } catch (error) {
        console.log("error while fetching category", error);
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
  const { data: discountCodes = [], isLoading: discountLoading } = useQuery({
    queryKey: ["shop-discounts"],
    queryFn: async () => {
      const res = await axiosInstance.get("product/api/get-discount-codes");
      return res.data?.discount_codes || [];
    },
  });
  const categories = data?.categories || [];
  const subCategoriesData = data?.subcategories || {};

  const selectedCategory = watch("category");
  const regularPrice = watch("regular_prices");

  const subCategories = useMemo(() => {
    return selectedCategory ? subCategoriesData[selectedCategory] || [] : [];
  }, [selectedCategory, subCategoriesData]);

  const onSubmit = async(data: unknown) => {
    try {
      setLoading(true)
          await axiosInstance.post("/product/api/create-product",data)
        router.push("/dashboard/all-products")
    } catch (error) {
      console.log("create product ",error)
    }finally{
      setLoading(false)
    }

  };

  const convertFileToBase64 = (file: File) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };
  const handleImageChange = async (file: File | null, index: number) => {
    if (!file) return;
    setPicLoading(true);
    try {
      const fileName = await convertFileToBase64(file);

      const response = await axiosInstance.post(
        "/product/api/upload-product-image",
        { fileName }
      );

      const uploadedImage = {
        fileId: response.data.fileId,
        file_url: response.data.file_url,
      };
      const updatedImages = [...images];
      updatedImages[index] = uploadedImage;
      if (index == images.length - 1 && updatedImages.length < 8) {
        updatedImages.push(null);
      }
      setImages(updatedImages);
      setValue("images", updatedImages);
    } catch (error) {
      console.log(error, "error in handleChange image");
    } finally {
      setPicLoading(false);
    }
  };

  const handleRemoveImage = async (index: number) => {
    try {
      const updatedImages = [...images];
      const imageToDelete = updatedImages[index];
      if (imageToDelete && typeof imageToDelete === "object") {
        // delete out picture
        await axiosInstance.delete("/product/api/delete-product-image", {
          data: { fileId: imageToDelete.fileId },
        });
      }
      updatedImages.splice(index, 1);
      if (!updatedImages.includes(null) && updatedImages.length < 8) {
        updatedImages.push(null);
      }
      setValue("images", images);
    } catch (error) {
      console.log(error, "error in remove image");
    }
  };

  const countWords = (text?: string): number => {
    if (!text) return 0;
    const matches = text.match(/\S+/g);
    return matches ? matches.length : 0;
  };

  const handleSaveDraft = () => {};
  const applyTransformation=async (transformation:string)=>{
    if(!selectedImage || processing)return;
    setProcessing(true);
    setActiveEffect(transformation);
    try {
      const tranformedUrl=`${selectedImage}?tr=${transformation}`;
      setSelectedImage(tranformedUrl)
      
    } catch (error) {
      console.log("error in transformation")
    }finally{
      setProcessing(false)
    }
  }
  return (
    <form
      className="w-full mx-auto p-8 shadow-md rounded-lg text-white "
      onSubmit={handleSubmit(onSubmit)}
    >
      {/* Heading and Form */}
      <h2 className=" text-2xl py-2 font-semibold font-poppins text-white">
        Create Product
      </h2>

      <div className="flex items-center">
        <span className="text-[#80Deea] cursor-pointer "> Dashboard</span>
        <ChevronRight size={20} className="opacity-[.8]" />
        <span>Create Product</span>
      </div>

      {/* Content Layout */}
      <div className="py-4 w-full flex gap-6">
        {/* Left Side Image upload */}
        <div className="md:w-[35%]">
          {images?.length > 0 && (
            <ImagePlaceHolder
              setOpenImageModal={setOpenImageModal}
              size={"765 x 850"}
              small={false}
              index={0}
              onImageChange={handleImageChange}
              images={images}
              setSelectedImage={setSelectedImage}
              onRemove={handleRemoveImage}
              picLoading={picLoading}
            />
          )}
          <div className="grid grid-cols-2 gap-3 mt-4">
            {images.slice(1).map((_, index) => (
              <ImagePlaceHolder
                key={index}
                setOpenImageModal={setOpenImageModal}
                size={"765 x 850"}
                small={true}
                index={index + 1}
                onImageChange={handleImageChange}
                images={images}
                setSelectedImage={setSelectedImage}
                onRemove={handleRemoveImage}
                picLoading={picLoading}
              />
            ))}
          </div>
        </div>

        {/* Right side form input */}
        <div className="md:w-[65%]">
          <div className="w-full flex gap-6">
            {/* Product Title input */}
            <div className="w-2/4">
              <Input
                label="Product Title *"
                placeholder="Enter product title"
                {...register("title", { required: "Title is required" })}
              />
              {errors.title && (
                <p className="text-red-500 text-sm">
                  {String(errors.title.message)}
                </p>
              )}
              <div className="mt-2">
                <Input
                  type="textarea"
                  rows={7}
                  cols={10}
                  label="Short Desc"
                  placeholder="Enter product description"
                  {...register("short_description", {
                    required: "short_description is required",
                    validate: (value) => {
                      return (
                        countWords(value) <= 100 ||
                        "Bio cannot exceed 100 words"
                      );
                    },
                  })}
                />
                {errors.short_description && (
                  <p className="text-red-500 text-sm">
                    {String(errors.short_description.message)}
                  </p>
                )}
              </div>
              <div className="mt-2">
                <Input
                  label="Tags *"
                  placeholder="apple flagship"
                  {...register("tags", {
                    required: "Separate tags should be comma separate",
                  })}
                />
                {errors.tags && (
                  <p className="text-red-500 text-sm">
                    {String(errors.tags.message)}
                  </p>
                )}
              </div>
              <div className="mt-2">
                <Input
                  label="Warranty *"
                  placeholder="1/ No Warranty"
                  {...register("warranty", {
                    required: "Warranty is required!",
                  })}
                />
                {errors.warranty && (
                  <p className="text-red-500 text-sm">
                    {String(errors.warranty.message)}
                  </p>
                )}
              </div>
              <div className="mt-2">
                <Input
                  label="Slug *"
                  placeholder="Product Slug"
                  className="border-gray-700"
                  {...register("slug", {
                    required: "Slug is required!",
                    pattern: {
                      value: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                      message:
                        "Invalid Slug format! Use Only lowercase letter and numbers",
                    },
                    minLength: {
                      value: 3,
                      message: "Slug must be at least 3 character long",
                    },
                    maxLength: {
                      value: 50,
                      message: "Slug must not exceed 50 character",
                    },
                  })}
                />
                {errors.slug && (
                  <p className="text-red-500 text-sm">
                    {String(errors.slug.message)}
                  </p>
                )}
              </div>
              <div className="mt-2">
                <Input
                  label="Brand *"
                  placeholder="Apple"
                  className="border-gray-700"
                  {...register("brand")}
                />
                {errors.brand && (
                  <p className="text-red-500 text-sm">
                    {String(errors.brand.message)}
                  </p>
                )}
              </div>
              <div className="mt-2">
                <ColorSelector control={control} errors={errors} />
              </div>
              <div className="mt-2">
                <CustomSpecification control={control} errors={errors} />
              </div>
              <div className="mt-2">
                <CustomProperties control={control} />
              </div>
              <div className="mt-2">
                <label className="block font-semibold text-gray-300 mb-1">
                  Cash on Delivery
                </label>
                <select
                  {...register("cash_on_delivery", {
                    required: "Cash on Delivery is required",
                  })}
                  defaultValue={"yes"}
                  className="w-full border outline-none border-gray-700 bg-transparent p-2 rounded-md"
                >
                  <option value="yes" className="bg-black">
                    Yes
                  </option>
                  <option value="no" className="bg-black">
                    No
                  </option>
                </select>
                {errors.cash_on_delivery && (
                  <p className="text-red-500 text-sm">
                    {String(errors.cash_on_delivery.message)}
                  </p>
                )}
              </div>
            </div>

            {/* Category */}
            <div className="w-2/4">
              <label className="block font-semibold text-gray-300 mb-1">
                Category *
              </label>
              {isLoading ? (
                <p className="text-gray-400">Loading categories...</p>
              ) : isError ? (
                <p className="text-red-500">Failed to load categoires</p>
              ) : (
                <Controller
                  name="category"
                  control={control}
                  rules={{ required: "Category is required" }}
                  render={({ field }) => (
                    <select
                      {...field}
                      className="w-full border outline-none border-gray-700 bg-transparent p-2 rounded-md"
                    >
                      <option value="" className="bg-black">
                        Select Category
                      </option>
                      {categories?.map((category: string) => (
                        <option
                          key={category}
                          value={category}
                          className="bg-black"
                        >
                          {category}
                        </option>
                      ))}
                    </select>
                  )}
                />
              )}
              {errors.category && (
                <p className="text-red-500 text-sm">
                  {String(errors.category.message)}
                </p>
              )}
              <div className="mt-2">
                <label className="block font-semibold text-gray-300 mb-1">
                  Sub Category *
                </label>
                {isLoading ? (
                  <p className="text-gray-400">Loading subcategories...</p>
                ) : isError ? (
                  <p className="text-red-500">Failed to load subcategoires</p>
                ) : (
                  <Controller
                    name="subCategory"
                    control={control}
                    rules={{ required: "Subcategory is required" }}
                    render={({ field }) => (
                      <select
                        {...field}
                        className="w-full border outline-none border-gray-700 bg-transparent p-2 rounded-md"
                      >
                        <option value="" className="bg-black">
                          Select Category
                        </option>
                        {subCategories?.map((subcategory: string) => (
                          <option
                            key={subcategory}
                            value={subcategory}
                            className="bg-black"
                          >
                            {subcategory}
                          </option>
                        ))}
                      </select>
                    )}
                  />
                )}
                {errors.subCategory && (
                  <p className="text-red-500 text-sm">
                    {String(errors.subCategory.message)}
                  </p>
                )}
              </div>
              <div className="mt-2">
                <div className="mt-2">
                  <label className="block font-semibold text-gray-300 mb-1">
                    Detailed Description (Min 100 Words)*
                  </label>
                  <Controller
                    control={control}
                    name="detailed_description"
                    rules={{
                      required: "Detailed description is required",
                      validate: (value) => {
                        const wordCount = value
                          ?.split(/\s+/)
                          .filter((word: string) => word).length;
                        return (
                          wordCount >= 100 ||
                          "Description must be at least 100 words"
                        );
                      },
                    }}
                    render={({ field }) => (
                      <RichTextEditor
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>
                <div className="mt-2">
                  <Input
                    label="Video URL "
                    placeholder="https://something.com"
                    className="border-gray-700"
                    {...register("video_url")}
                  />
                  {errors.video_url && (
                    <p className="text-red-500 text-sm">
                      {String(errors.video_url.message)}
                    </p>
                  )}
                </div>
                <div className="mt-2">
                  <Input
                    label="Regular Price"
                    placeholder="20$"
                    className="border-gray-700"
                    {...register("regular_price", {
                      valueAsNumber: true,
                      min: { value: 1, message: "min must be 1" },
                    })}
                  />
                  {errors.regular_price && (
                    <p className="text-red-500 text-sm">
                      {String(errors.regular_price.message)}
                    </p>
                  )}
                </div>
                <div className="mt-2">
                  <Input
                    label="Sale Price"
                    placeholder="15$"
                    className="border-gray-700"
                    {...register("sale_price", {
                      valueAsNumber: true,
                      min: { value: 1, message: "min must be 1" },
                    })}
                  />
                  {errors.sale_price && (
                    <p className="text-red-500 text-sm">
                      {String(errors.sale_price.message)}
                    </p>
                  )}
                </div>
                <div className="mt-2">
                  <Input
                    label="Stock"
                    placeholder=" Enter Qty"
                    className="border-gray-700"
                    {...register("stock", {
                      valueAsNumber: true,
                      min: { value: 1, message: "min must be 1" },
                      max: { value: 1000, message: "cannot exceed 1000" },
                    })}
                  />
                  {errors.stock && (
                    <p className="text-red-500 text-sm">
                      {String(errors.stock.message)}
                    </p>
                  )}
                </div>
                <div className="mt-2">
                  <SizeSelector control={control} errors={errors} />
                </div>
                <div className="mt-2">
                  {" "}
                  <label className="block font-semibold text-gray-300 mb-1">
                    Select Discount Codes
                  </label>
                  {discountLoading ? (
                    <p className="text-gray-400">Loading ...</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {discountCodes.map((code, i) => (
                        <button
                          type="button"
                          key={i}
                          className={`px-3 py-1 rounded-md text-sm font-semibold border ${
                            watch("discountCodes")?.includes(code.id)
                              ? "bg-blue-600  text-white border-blue-600 "
                              : "bg-gray-600 text-gray-300 border-gray-300 hover:bg-gray-700"
                          }`}
                          onClick={() => {
                            const currentSelection =
                              watch("discountCodes") || [];

                            const updateSelection = currentSelection?.includes(
                              code.id
                            )
                              ? currentSelection.filter(
                                  (id: string) => id !== code.id
                                )
                              : [...currentSelection, code.id];
                            setValue("discountCodes", updateSelection);
                          }}
                        >
                          {code?.public_name} ({code.discountValue}){" "}
                          {code.discountType == "percentage" ? "%" : "$"}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            {isChanged && (
              <button
                type="button"
                className="px-4 py-2 bg-gray-700 text-white rounded-md"
                onClick={handleSaveDraft}
              >
                Save Draft
              </button>
            )}
            <button
              type="submit"
              className="px-4 py-2 bg-blue-700 text-white rounded-md"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create"}
            </button>
          </div>
        </div>
        {openImageModal && (
          <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-slate-950/60 z-50">
            <div className=" bg-gray-800 p-6 rounded-lg w-[450px] text-white">
              <div className="flex justify-between items-center pb-3 mb-3">
                <h2 className="text-lg font-semibold">Enhance Product Image</h2>
                <X
                  size={20}
                  className="cursor-pointer"
                  onClick={() => setOpenImageModal(!openImageModal)}
                />
              </div>
              <div className="relative w-full h-[250px] rounded-md overflow-hidden border border-gray-600">
                <Image src={selectedImage} alt="No Image" layout="fill" />
              </div>
              {selectedImage && (
                <div className="mt-4 space-y-2">
                  <h3 className="text-white text-sm font-semibold">
                    AI Enhancements
                  </h3>
                  <div className="grid grid-cols-2 gap-3 mx-h-[250px] overflow-y-auto">
                    {enhancements.map(
                      ({ label, effect }) => (
                        <button
                        type="button"
                          key={effect}
                          className={`p-2 rounded-md flex items-center gap-2 ${
                            activeEffect === effect
                              ? "bg-blue-600 text-white"
                              : "bg-gray-700 hover:bg-gray-600"
                          }`}
                          onClick={()=>applyTransformation(effect)}
                          disabled={processing}
                        >
                          <Wand size={18} />
                          {label}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </form>
  );
};

export default CreateProduct;
