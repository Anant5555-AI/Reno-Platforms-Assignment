"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });
    formData.append("image", data.image[0]);

    try {
      const res = await fetch("/api/schools", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.text();
        console.error("Failed:", errorData);
        alert("Failed to add school. Please try again.");
      } else {
        const result = await res.json();
        alert("School added successfully!");
        router.push("/showschool");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Add New School</h1>
          <p className="text-lg text-gray-600">Fill in the details below to register a new school</p>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-blue-700 mb-1">
                    School Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                    {...register("name", { required: true })} 
                    placeholder="Enter school name" 
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm text-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">Name is required</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-700 mb-1">
                    Contact Number <span className="text-red-500">*</span>
                  </label>
                  <input 
                    {...register("contact", { required: true, pattern: /^[0-9]{10}$/ })} 
                    placeholder="Enter 10-digit number" 
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm text-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  {errors.contact && <p className="mt-1 text-sm text-red-600">Enter valid 10-digit number</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-700 mb-1">
                  Address <span className="text-red-500">*</span>
                </label>
                <input 
                  {...register("address", { required: true })} 
                  placeholder="Enter full address" 
                  className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm text-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-blue-700 mb-1">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input 
                    {...register("city", { required: true })} 
                    placeholder="City" 
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm text-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-700 mb-1">
                    State <span className="text-red-500">*</span>
                  </label>
                  <input 
                    {...register("state", { required: true })} 
                    placeholder="State" 
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm text-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input 
                    {...register("email_id", { required: true, pattern: /^\S+@\S+$/i })} 
                    placeholder="school@example.com" 
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm text-blue-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  {errors.email_id && <p className="mt-1 text-sm text-red-600">Enter valid email address</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-blue-700 mb-1">
                  School Image <span className="text-red-500">*</span>
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                  <div className="space-y-1 text-center">
                    <svg
                      className="mx-auto h-12 w-12 text-gray-400"
                      stroke="currentColor"
                      fill="none"
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                    >
                      <path
                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="flex text-sm text-blue-600">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                      >
                        <span>Upload a file</span>
                        <input 
                          id="file-upload" 
                          name="file-upload" 
                          type="file" 
                          className="sr-only"
                          {...register("image", { required: true })} 
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                  </div>
                </div>
                {errors.image && <p className="mt-1 text-sm text-red-600">Please upload an image</p>}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : 'Add School'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}