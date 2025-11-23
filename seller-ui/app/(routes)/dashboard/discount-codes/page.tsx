"use client";
import axiosInstance from "@/utils/axiosinstance";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronRight, Plus, Trash, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Input } from "common-ui";
import { AxiosError } from "axios";
import DeleteDiscount from "@/app/shared/components/modal/deletediscount";

const DiscountCodes = () => {
  const [showModal, setShowModal] = useState(false);
  const [showDeletModal, setShowDeleteModal] = useState(false);
  const [discountData, setDiscountData] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      public_name: "",
      discountType: "percentage",
      discountValue: "",
      discountCode: "",
    },
  });

  const queryClient = useQueryClient();

  const createDiscountMutation = useMutation({
    mutationFn: async (data) => {
      await axiosInstance.post("/product/api/create-discount-code", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shop-discounts"] });
      reset();
      setShowModal(false);
    },
  });

  const { data: discountCodes = [], isLoading } = useQuery({
    queryKey: ["shop-discounts"],
    queryFn: async () => {
      const res = await axiosInstance.get("product/api/get-discount-codes");
      return res.data?.discount_codes || [];
    },
  });
  const handleDeleteCode = (discount) => {
    setDiscountData(discount);
    setShowDeleteModal(true);
  };
  const onSubmit = async (data: any) => {
    if (discountCodes.length >= 8) {
      toast.error("You can only create upto 8 discount code");
      return;
    }
    createDiscountMutation.mutate(data);
  };

    const deleteDiscountMutation = useMutation({
    mutationFn: async (discontId) => {
      await axiosInstance.delete(`/product/api/delete-discount-code/${discontId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shop-discounts"] });
      setShowDeleteModal(false);
      toast.success("Discount code deleted successfully !");

    },
  });

  return (
    <div className="w-full min-h-screen p-8">
      <div className="flex justify-between items-center mb-1">
        <h2 className="text-2xl text-white font-semibold">Discount Codes</h2>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          onClick={() => setShowModal(true)}
        >
          <Plus size={18} /> Create Discount
        </button>
      </div>
      {/* Bread Crumbs */}
      <div className="flex items-center text-white">
        <Link href={"/dashboard"} className="text-[#80Deea] cursor-pointer ">
          {" "}
          Dashboard
        </Link>
        <ChevronRight size={20} className="opacity-[.8]" />
        <span>Discount Codes</span>
      </div>
      <div className="mt-8 bg-gray-900 p-6 rounded-lg shadow-lg">
        <h3 className="text-lg font-semibold text-white mb-4">
          {" "}
          Your Discount Codes
        </h3>
        {isLoading ? (
          <p className="text-gray-400 text-center">Loading Discount ...</p>
        ) : (
          <>
            <table className="w-full text-white">
              <thead>
                <tr className=" border-b border-gray-800">
                  <th className="p-3 text-left ">Title</th>
                  <th className="p-3 text-left ">Type</th>
                  <th className="p-3 text-left ">Value</th>
                  <th className="p-3 text-left ">Code</th>
                  <th className="p-3 text-left ">Actions</th>
                </tr>
              </thead>
              <tbody>
                {discountCodes?.map((discount: any) => (
                  <tr
                    key={discount?.id}
                    className="border-b border-b-gray-800 hover:bg-gray-800 transition"
                  >
                    <td className="p-3">{discount?.public_name}</td>
                    <td className="p-3 capitalize">
                      {discount?.discountType == "percentage"
                        ? "Percentage (%)"
                        : "Flat ($)"}
                    </td>
                    <td className="p-3">
                      {discount?.discountType == "percentage"
                        ? `${discount.discountValue} %`
                        : `${discount.discountValue} ($)`}
                    </td>
                    <td className="p-3">{discount?.discountCode}</td>
                    <td className="p-3">
                      <button
                        className="text-red-400 hover:text-red-400 transition"
                        onClick={() => handleDeleteCode(discount)}
                      >
                        <Trash size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!isLoading && discountCodes?.length == 0 && (
              <p className="text-gray-400 w-full pt-2 block text-center">
                No Discount Code ...
              </p>
            )}
          </>
        )}
      </div>
            {showModal && (
          <div className="fixed top-0 left-0 w-full h-full bg-slate-950/50 flex items-center justify-center">
            <div className="bg-gray-800 p-6 rounded-lg w-[450px] shadow-lg">
              <div className="flex justify-between items-center border-b border-gray-700 pb-3">
                <h3 className="text-xl text-white">Create Discount Code</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={22} />
                </button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
                <Input
                  label="Title (Public Name)"
                  {...register("public_name", {
                    required: "Title is required",
                  })}
                />
                {errors.public_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {" "}
                    {errors.public_name.message}
                  </p>
                )}
                <div className="mt-2">
                  <label className=" block font-semibold text-gray-300 mb-1">
                    Discount Type
                  </label>
                  <Controller
                    control={control}
                    name="discountType"
                    render={({ field }) => (
                      <select
                        {...field}
                        className="w-full border outline-none border-gray-700 bg-gray-700 p-3 rounded-md text-white"
                      >
                        <option value={"percentage"}>Percentage</option>
                        <option value={"flat"}>Flat Amount</option>
                      </select>
                    )}
                  />
                </div>
                <div className="mt-2">
                  <Input
                    label="Discount Value"
                    type="number"
                    min={1}
                    {...register("discountValue", {
                      required: "Value is required",
                    })}
                  />
                  {errors.discountValue && (
                    <p className="text-red-500 text-xs mt-1">
                      {" "}
                      {errors.discountValue.message}
                    </p>
                  )}
                </div>
                <div className="mt-2">
                  <Input
                    label="Discount Code"
                    {...register("discountCode", {
                      required: "Code is required",
                    })}
                  />
                  {errors.discountCode && (
                    <p className="text-red-500 text-xs mt-1">
                      {" "}
                      {errors.discountCode.message}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={createDiscountMutation.isPending}
                  className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold py-2 flex items-center justify-center gap-2"
                >
                  {" "}
                  <Plus size={18} />{" "}
                  {createDiscountMutation.isPending ? "Creating ..." : "Create"}{" "}
                </button>

                {createDiscountMutation.isError && (
                  <p className="text-red-500 text-xs mt-2">
                    {" "}
                    {(
                      createDiscountMutation.error as AxiosError<{
                        messsage: string;
                      }>
                    )?.response?.data?.messsage || "Something went wrong"}
                  </p>
                )}
              </form>
            </div>
          </div>
        )}
              {showDeletModal && discountData &&  (
                <DeleteDiscount discount={discountData } onClose={()=>setShowDeleteModal(false)} 
                onConfirm={()=>deleteDiscountMutation.mutate(discountData?.id)}
                />

        )}
    </div>
  );
};

export default DiscountCodes;
