"use client";

import { useState } from "react";
import axios from "axios";

import {
  categorySchema,
  categoryUpdateSchema,
} from "../schemas/category.schema";

import type { Category } from "../types/category.types";

import { useCreateCategory } from "../hooks/use-create-category";
import { useUpdateCategory } from "../hooks/use-update-category";

interface CategoryFormProps {
  category?: Category | null;
  categories: Category[];
  onSuccess: () => void;
  onCancel: () => void;
}

export default function CategoryForm({
  category,
  categories,
  onSuccess,
  onCancel,
}: CategoryFormProps) {

  const isEditing = Boolean(category);

  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();

  const [name, setName] = useState(category?.name ?? "");

  const [parent, setParent] = useState(
    category?.parent ?? ""
  );

  const [imageFile, setImageFile] = useState<File | null>(null);

  const [removeImage, setRemoveImage] = useState(false);

  const [isFeature, setIsFeature] = useState(
    category?.is_feature ?? false
  );

  const [isActive, setIsActive] = useState(
    category?.is_active ?? false
  );

  const [displayOrder, setDisplayOrder] = useState(
    category?.display_order ?? 0
  );

  const [formError, setFormError] = useState("");

  const isPending =
    createMutation.isPending || updateMutation.isPending;

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setFormError("");

    const values = {
      name,
      parent: parent || null,
      image_file: imageFile,
      is_feature: isFeature,
      is_active: isActive,
      display_order: Number(displayOrder),
    };

    const schema = isEditing
      ? categoryUpdateSchema
      : categorySchema;

    const validation = schema.safeParse({
      ...values,
      ...(isEditing ? { remove_image: removeImage } : {}),
    });

    if (!validation.success) {
      setFormError(validation.error.issues[0]?.message ?? "Invalid form data.");
      return;
    }

    try {
      if (category) {
        await updateMutation.mutateAsync({
          id: category.id,
          data: {
            ...values,
            remove_image: removeImage,
          },
        });
      } else {
        await createMutation.mutateAsync(values);
      }

      onSuccess();

    }
    // catch (error) {
    //   setFormError(
    //     error instanceof Error
    //       ? error.message
    //       : "Failed to save category."
    //   );
    // }
    catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("CATEGORY API ERROR:", {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message,
      });

      setFormError(
        JSON.stringify(
          error.response?.data ?? error.message,
          null,
          2
        )
      );
    } else {
      console.error(error);

      setFormError(
        error instanceof Error
          ? error.message
          : "Failed to save category."
      );
    }
  }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border p-5"
    >
      <h2 className="text-xl font-semibold">
        {isEditing ? "Update Category" : "Create Category"}
      </h2>

      {/* Category Name */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Category Name
        </label>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter category name"
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Parent Category */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Parent Category
        </label>

        <select
          value={parent}
          onChange={(e) => setParent(e.target.value)}
          className="w-full rounded-lg border p-3"
        >
          <option value="">Main Category (No Parent)</option>

          {categories
            .filter((item) => item.id !== category?.id)
            .map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
        </select>
      </div>

      {/* Category Image */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Category Image
        </label>

        {category?.image_url && !removeImage && (
          <div className="mb-3">
            <img
              src={category.image_url}
              alt={category.name}
              className="h-24 w-24 rounded-lg object-cover"
            />

            <label className="mt-2 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={removeImage}
                onChange={(e) => setRemoveImage(e.target.checked)}
              />
              Remove existing image
            </label>
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setImageFile(e.target.files?.[0] ?? null);
            setRemoveImage(false);
          }}
          className="w-full rounded-lg border p-3"
        />

        {imageFile && (
          <p className="mt-2 text-sm text-gray-500">
            Selected: {imageFile.name}
          </p>
        )}
      </div>

      {/* Display Order */}

      <div>
        <label className="mb-2 block text-sm font-medium">
          Display Order
        </label>

        <input
          type="number"
          min="0"
          value={displayOrder}
          onChange={(e) =>
            setDisplayOrder(Number(e.target.value))
          }
          className="w-full rounded-lg border p-3"
        />
      </div>

      {/* Featured */}

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isFeature}
          onChange={(e) => setIsFeature(e.target.checked)}
        />
        Featured Category
      </label>

      {/* Active */}

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
        />
        Active Category
      </label>

      {/* Error */}

      {formError && (
        <p className="whitespace-pre-line text-sm text-red-600">
          {formError}
        </p>
      )}

      {/* Actions */}

      <div className="flex gap-3">

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-black px-5 py-3 text-white disabled:opacity-50"
        >
          {isPending
            ? "Saving..."
            : isEditing
              ? "Update Category"
              : "Create Category"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          className="rounded-lg border px-5 py-3"
        >
          Cancel
        </button>

      </div>
    </form>
  );
}
