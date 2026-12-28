"use client";

import axios from "axios";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { X, Loader2, Upload, Trash2, ImagePlus } from "lucide-react";

import {
  categorySchema,
  categoryUpdateSchema,
} from "../schemas/category.schema";

import type { Category, CategoryLevel,} from "../types/category.types";

import { useCreateCategory } from "../hooks/use-create-category";
import { useUpdateCategory } from "../hooks/use-update-category";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

// Helper Functions

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (typeof data === "string") {
      return data;
    }

    if (data && typeof data === "object") {
      const messages = Object.values(data)
        .flat()
        .filter(
          (value): value is string =>
            typeof value === "string"
        );

      if (messages.length > 0) {
        return messages.join("\n");
      }
    }
  }

  if (error instanceof Error) {
    return error.message;
  }
  return "Failed to save category.";
}

//Props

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

  const isPending =
    createMutation.isPending || updateMutation.isPending;

  const [name, setName] = useState(category?.name ?? "");
  const [parent, setParent] = useState(category?.parent ?? "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [isFeature, setIsFeature] = useState(category?.is_feature ?? false);
  const [isActive, setIsActive] = useState(category?.is_active ?? false);
  const [displayOrder, setDisplayOrder] = useState(
    String(category?.display_order ?? 0)
  );


  const [categoryLevel, setCategoryLevel] =
    useState<CategoryLevel>(
      category?.level ?? "primary"
    );
  const primaryCategories = useMemo(
    () => categories.filter((item) => item.parent === null),
    [categories]
  );
  const hasSubcategories = useMemo(
    () => category ? categories.some( (item) => item.parent === category.id): false,
    [categories, category?.id]
  );

  const [formError, setFormError] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setName(category?.name ?? "");
    setParent(category?.parent ?? "");
    setImageFile(null);
    setRemoveImage(false);
    setIsFeature(category?.is_feature ?? false);
    setIsActive(category?.is_active ?? false);
    setDisplayOrder(String(category?.display_order ?? 0));
    setCategoryLevel(category?.level ?? "primary");
    setFormError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [
    category?.id,
    category?.name,
    category?.parent,
    category?.is_feature,
    category?.is_active,
    category?.display_order,
  ])

// Image Preview Management
  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);


  function isAllowedImageType(
    type: string
  ): boolean {
    return (
      ALLOWED_IMAGE_TYPES as readonly string[]
    ).includes(type);
  }

  function handleImageChange(e: ChangeEvent<HTMLInputElement>
  ) {
    const file = e.currentTarget.files?.[0] ?? null;
    e.currentTarget.value = "";
    if (!file) return;
    setFormError("");

    if (!isAllowedImageType(file.type)) {
      setImageFile(null);
      setFormError(
        "Only JPEG, PNG, and WebP images are allowed."
      );
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setImageFile(null);
      setFormError("Image size must not exceed 5 MB.");
      return;
    }
    setImageFile(file);
    setRemoveImage(false);
  }


  function handleRemoveSelectedImage() {
    setImageFile(null);
    setRemoveImage(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleRemoveExistingImage() {
    setImageFile(null);
    setRemoveImage(true);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleUndoImageRemoval() {
    setRemoveImage(false);
  }


  // Form Validations

  function validateForm() {
    if (categoryLevel === "primary" && parent) {
      return {
        success: false as const,
        error: "Primary categories cannot have a parent.",
      };
    }

    if (categoryLevel === "secondary" && !parent) {
      return {
        success: false as const,
        error: "Please select a primary category.",
      };
    }
    if (
      displayOrder.trim() === "" ||
      !Number.isInteger(Number(displayOrder)) ||
      Number(displayOrder) < 0
    ) {
      return {
        success: false as const,
        error: "Display order must be a non-negative integer.",
      };
    }

    const values = {
      name: name.trim(),
      parent: categoryLevel === "primary" ? null : parent,
      image_file: imageFile,
      is_feature: isFeature,
      is_active: isActive,
      display_order: Number(displayOrder),
    };

    if (category) {
      const validation = categoryUpdateSchema.safeParse({
        ...values,
        remove_image: removeImage,
      });

      if (!validation.success) {
        return {
          success: false as const,
          error:
            validation.error.issues[0]?.message ??
            "Invalid form data.",
        };
      }
      return {
        success: true as const,
        data: validation.data,
      };
    }
    const validation = categorySchema.safeParse(values);
    if (!validation.success) {
      return {
        success: false as const,
        error:
          validation.error.issues[0]?.message ??
          "Invalid form data.",
      };
    }
    return {
      success: true as const,
      data: validation.data,
    };
  }


  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;
    setFormError("");
    const validation = validateForm();
    if (!validation.success) {
      setFormError(validation.error);
      return;
    }
    try {
      if (category) {
        await updateMutation.mutateAsync({
          id: category.id,
          data: validation.data,
        });
      } else {
        await createMutation.mutateAsync(validation.data);
      }

      onSuccess();
    } catch (error) {
      setFormError(getErrorMessage(error));
    }
  }

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-foreground/70 p-4"
      onClick={() => !isPending && onCancel()}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg m-10 overflow-y-auto rounded-2xl border bg-surface/90 py-10 px-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}

        <div className="mb-6 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold text-surface-foreground">
              {isEditing ? "Edit Category" : "Create Category"}
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {isEditing
                ? "Update your category information."
                : "Add a new category to Scale Africa."}
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            aria-label="Close modal"
            className="rounded-md p-2 hover:bg-accent disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label
              htmlFor="category-name"
              className="mb-2 block text-sm font-medium"
            >
              Category Name
            </label>

            <input
              id="category-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter category name"
              className="w-full rounded-lg border bg-background p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Category Level
            </label>
            <select
              value={categoryLevel}
              onChange={(e) => {
                const level = e.target.value as CategoryLevel;

                setCategoryLevel(level);
                setParent("");
                setFormError("");
              }}
              className="w-full rounded-lg border bg-background p-3"
            >
              <option value="primary">
                Primary Category
              </option>
              <option
                value="secondary"
                disabled={hasSubcategories}
              >
                Secondary Category
              </option>
            </select>
            {hasSubcategories && (
              <p className="mt-2 text-xs text-muted-foreground">
                This category has secondary categories and cannot
                be changed into a secondary category.
              </p>
            )}
          </div>

          {categoryLevel === "secondary" && (
            <div>
              <label
                htmlFor="parent-category"
                className="mb-2 block text-sm font-medium"
              >
                Primary Category
              </label>

              <select
                id="parent-category"
                value={parent}
                onChange={(e) => setParent(e.target.value)}
                className="w-full rounded-lg border bg-background p-3"
              >
                <option value="">
                  Select Primary Category
                </option>

                {primaryCategories
                  .filter((item) => item.id !== category?.id)
                  .map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
              </select>
            </div>
          )}


          <div className="space-y-3">
            <label className="block text-sm font-medium">
              Category Image
            </label>

            <div className="flex items-start gap-4">

              {/* Image Preview */}

              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border bg-muted">

                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="New category image preview"
                    className="h-full w-full object-cover"
                  />
                ) : category?.image_url && !removeImage ? (
                  <img
                    src={category.image_url}
                    alt={category.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
                    <ImagePlus size={24} />
                    <span className="text-xs">No image</span>
                  </div>
                )}

              </div>

              <div className="flex flex-col gap-2">

                <label
                  htmlFor="category-image"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
                >
                  <Upload size={16} />
                  {imageFile ? "Change Image" : "Upload Image"}
                </label>

                <input
                  ref={fileInputRef}
                  id="category-image"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={handleImageChange}
                />

                {imageFile && (
                  <>
                    <p className="max-w-48 truncate text-xs text-muted-foreground">
                      {imageFile.name}
                    </p>

                    <button
                      type="button"
                      onClick={handleRemoveSelectedImage}
                      className="inline-flex items-center gap-2 text-xs text-destructive hover:underline"
                    >
                      <Trash2 size={14} />
                      Cancel upload
                    </button>
                  </>
                )}

                {category?.image_url && !imageFile && !removeImage && (
                  <button
                    type="button"
                    onClick={handleRemoveExistingImage}
                    className="inline-flex items-center gap-2 text-xs text-destructive hover:underline"
                  >
                    <Trash2 size={14} />
                    Remove existing image
                  </button>
                )}

                {removeImage && (
                  <button
                    type="button"
                    onClick={handleUndoImageRemoval}
                    className="text-xs text-muted-foreground hover:underline"
                  >
                    Undo removal
                  </button>
                )}
              </div>
            </div>
          </div>


          <div>
            <label
              htmlFor="display-order"
              className="mb-2 block text-sm font-medium"
            >
              Display Order
            </label>

            <input
              type="number"
              min="0"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(e.target.value)}
              className="w-full rounded-lg border bg-background p-3"
            />
          </div>


          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={isFeature}
              onChange={(e) => setIsFeature(e.target.checked)}
            />
            Featured Category
          </label>


          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            Active Category
          </label>


          {formError && (
            <p
              role="alert"
              className="whitespace-pre-line text-sm text-destructive"
            >
              {formError}
            </p>
          )}


          <div className="flex justify-end gap-3 border-t pt-5">
            <button
              type="button"
              onClick={onCancel}
              disabled={isPending}
              className="rounded-lg border px-5 py-3 text-sm font-medium hover:bg-muted disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50"
            >
              {isPending && (
                <Loader2 size={16} className="animate-spin" />
              )}

              {isPending
                ? "Saving..."
                : isEditing
                  ? "Update Category"
                  : "Create Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
