"use client";
import { useForm, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

export type Field = {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
};

export const formSchema = (fields: Field[]) =>
  z.object(
    Object.fromEntries(
      fields.map((f: Field) => [f.name, z.string().min(f.required ? 1 : 0)])
    )
  );

export function SimpleForm({
  fields,
  onSubmit,
  submitLabel,
}: {
  fields: Field[];
  submitLabel?: string;
  onSubmit: (values: Record<string, string>) => Promise<void> | void;
}) {
  const schema = formSchema(fields);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Record<string, string>>({ resolver: zodResolver(schema) });
  const [loading, setLoading] = useState(false);

  const submit: SubmitHandler<Record<string, string>> = async (values) => {
    setLoading(true);
    await onSubmit(values);
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-6">
      {fields.map((f: Field) => (
        <div key={f.name} className="space-y-2">
          <label 
            htmlFor={f.name}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {f.label}
            {f.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <input
            id={f.name}
            type={f.type ?? "text"}
            placeholder={f.placeholder}
            className={`
              w-full px-4 py-3 rounded-xl border-2 transition-all duration-200
              focus:outline-none focus:ring-4 focus:ring-blue-500/20
              ${errors[f.name] 
                ? 'border-red-300 bg-red-50 dark:bg-red-900/20 dark:border-red-600' 
                : 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-500'
              }
              text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
            `}
            {...register(f.name)}
          />
          {errors[f.name] && (
            <p className="text-sm text-red-600 dark:text-red-400 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors[f.name]?.message}
            </p>
          )}
        </div>
      ))}
      
      <button 
        disabled={loading} 
        className={`
          w-full px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-200
          ${loading 
            ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
          }
          focus:outline-none focus:ring-4 focus:ring-blue-500/30
        `} 
        type="submit"
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Creating your store...
          </div>
        ) : (
          submitLabel ?? "Submit"
        )}
      </button>
    </form>
  );
}


