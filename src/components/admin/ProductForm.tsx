"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Loader2, Plus, Upload, X } from "lucide-react";
import type { Product, Category } from "@/lib/types";
import { saveProduct } from "@/lib/actions";
import {
  CONNECTIVITY_OPTIONS,
  POWER_OPTIONS,
  SPEC_FIELD_KEYS,
  WARRANTY_OPTIONS,
} from "@/lib/services";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import {
  formatFileSize,
  IMAGE_ACCEPT,
  isAllowedImageFormat,
  isValidImageSize,
  MAX_PRODUCT_IMAGES,
} from "@/lib/image-validation";
import { uploadShopAsset } from "@/lib/upload-shop-asset";

const MAX_IMAGES = MAX_PRODUCT_IMAGES;

interface ProductFormProps {
  categories: Category[];
  product?: Product | null;
  redirectTo?: string;
}

type SpecPair = { key: string; value: string };

type UploadProgress = {
  current: number;
  total: number;
  label: string;
};

type FilePreview = {
  file: File;
  previewUrl: string;
};

function parseProductFormState(specifications: Record<string, string> = {}) {
  const knownKeys = new Set<string>(SPEC_FIELD_KEYS);
  const customSpecs: SpecPair[] = Object.entries(specifications)
    .filter(([key]) => !knownKeys.has(key as (typeof SPEC_FIELD_KEYS)[number]))
    .map(([key, value]) => ({ key, value }));

  const colors = specifications.Colors
    ? specifications.Colors.split(", ").filter(Boolean)
    : [];

  return {
    brand: specifications.Brand || "",
    model: specifications["Model / Version"] || "",
    year: specifications["Year of Release"] || "",
    warranty: specifications.Warranty || "",
    colors: colors.length > 0 ? colors : [""],
    weight: specifications.Weight || "",
    dimensions: specifications.Dimensions || "",
    connectivity: specifications.Connectivity || "",
    power: specifications.Power || "",
    customSpecs: customSpecs.length > 0 ? customSpecs : [{ key: "", value: "" }],
  };
}

export function ProductForm({
  categories,
  product,
  redirectTo = "/admin/products",
}: ProductFormProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initialExistingUrls = product?.images ?? [];
  const existingUrlsRef = useRef<string[]>(initialExistingUrls);
  const selectedFilesRef = useRef<File[]>([]);
  const filePreviewsRef = useRef<FilePreview[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(null);
  const [existingUrls, setExistingUrls] = useState<string[]>(initialExistingUrls);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [filePreviews, setFilePreviews] = useState<FilePreview[]>([]);
  const [isAvailable, setIsAvailable] = useState(product?.is_available ?? true);
  const [formState, setFormState] = useState(() =>
    parseProductFormState(product?.specifications)
  );

  function syncSelectedFiles(files: File[], previews: FilePreview[]) {
    selectedFilesRef.current = files;
    filePreviewsRef.current = previews;
    setSelectedFiles(files);
    setFilePreviews(previews);
    console.log("=== SELECTED FILES SYNCED ===", files.length, files.map((f) => f.name));
  }

  function removeExistingUrl(index: number) {
    setExistingUrls((prev) => {
      const next = prev.filter((_, i) => i !== index);
      existingUrlsRef.current = next;
      return next;
    });
  }

  function removeSelectedFile(index: number) {
    const removed = filePreviewsRef.current[index];
    if (removed) URL.revokeObjectURL(removed.previewUrl);

    const nextFiles = selectedFilesRef.current.filter((_, i) => i !== index);
    const nextPreviews = filePreviewsRef.current.filter((_, i) => i !== index);
    syncSelectedFiles(nextFiles, nextPreviews);
  }

  function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    console.log("=== UPLOAD START === (image selection)");
    const files = e.target.files;
    if (!files?.length) {
      console.log("=== IMAGE SELECTED === no files chosen");
      return;
    }

    e.target.value = "";
    setError("");

    const validFiles: File[] = [];
    let maxAlertShown = false;

    for (const file of Array.from(files)) {
      console.log("=== IMAGE SELECTED ===", file.name, file.size);

      if (!isAllowedImageFormat(file)) {
        showToast("Only JPG, PNG and WebP images are allowed.");
        continue;
      }

      if (!isValidImageSize(file)) {
        showToast(
          `Image '${file.name}' is too large. Maximum size is 1MB. Please compress the image and try again.`
        );
        continue;
      }

      const totalCount = existingUrlsRef.current.length + selectedFilesRef.current.length + validFiles.length;
      if (totalCount >= MAX_IMAGES) {
        if (!maxAlertShown) {
          showToast("Maximum 5 images allowed per product.");
          maxAlertShown = true;
        }
        break;
      }

      validFiles.push(file);
      console.log("=== PREVIEW CREATED ===", file.name);
    }

    if (validFiles.length === 0) {
      console.log("=== NO VALID FILES ADDED ===");
      return;
    }

    const nextFiles = [...selectedFilesRef.current, ...validFiles].slice(
      0,
      MAX_IMAGES - existingUrlsRef.current.length
    );
    const nextPreviews = [
      ...filePreviewsRef.current,
      ...validFiles.map((file) => ({
        file,
        previewUrl: URL.createObjectURL(file),
      })),
    ].slice(0, MAX_IMAGES - existingUrlsRef.current.length);

    syncSelectedFiles(nextFiles, nextPreviews);
    console.log("=== PREVIEW STATE ===", nextFiles.length, "file(s) ready");
  }

  async function uploadFiles(files: File[]): Promise<string[] | null> {
    console.log("=== FILES TO UPLOAD ===", files.length, files.map((f) => f.name));

    const uploadedUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      setUploadProgress({
        current: i + 1,
        total: files.length,
        label: `Uploading ${file.name}...`,
      });

      console.log("=== UPLOADING TO SUPABASE ===", file.name);
      const result = await uploadShopAsset(file, "products");
      console.log("=== UPLOAD RESULT ===", result);

      if (result.error) {
        showToast(result.error);
        setUploadProgress(null);
        return null;
      }

      if (result.url) {
        uploadedUrls.push(result.url);
      }
    }

    setUploadProgress(null);
    return uploadedUrls;
  }

  function buildSpecifications(): Record<string, string> {
    const specs: Record<string, string> = {};

    if (formState.brand.trim()) specs.Brand = formState.brand.trim();
    if (formState.model.trim()) specs["Model / Version"] = formState.model.trim();
    if (formState.year.trim()) specs["Year of Release"] = formState.year.trim();
    if (formState.warranty) specs.Warranty = formState.warranty;
    if (formState.weight.trim()) specs.Weight = formState.weight.trim();
    if (formState.dimensions.trim()) specs.Dimensions = formState.dimensions.trim();
    if (formState.connectivity) specs.Connectivity = formState.connectivity;
    if (formState.power) specs.Power = formState.power;

    const colorList = formState.colors.map((c) => c.trim()).filter(Boolean);
    if (colorList.length > 0) specs.Colors = colorList.join(", ");

    for (const spec of formState.customSpecs) {
      if (spec.key.trim() && spec.value.trim()) {
        specs[spec.key.trim()] = spec.value.trim();
      }
    }

    return specs;
  }

  async function handleSave() {
    console.log("=== SUBMITTING FORM ===");

    const filesToUpload = selectedFilesRef.current;
    const savedUrls = existingUrlsRef.current;
    const totalImages = savedUrls.length + filesToUpload.length;

    setError("");

    const form = formRef.current;
    if (!form) {
      console.error("=== ERROR === form ref is null");
      setError("Form not ready. Please refresh the page.");
      return;
    }

    const formData = new FormData(form);
    const name = (formData.get("name") as string)?.trim();
    const priceRaw = formData.get("price") as string;
    const categoryId = formData.get("category_id") as string;

    console.log("=== FORM VALUES ===", {
      name,
      priceRaw,
      categoryId,
      brand: formState.brand,
      existingUrls: savedUrls.length,
      selectedFiles: filesToUpload.length,
      totalImages,
    });

    if (!name) {
      setError("Product name is required");
      return;
    }

    if (!formState.brand.trim()) {
      setError("Brand is required");
      return;
    }

    if (!categoryId) {
      setError("Category is required");
      return;
    }

    if (!priceRaw || Number.isNaN(parseFloat(priceRaw)) || parseFloat(priceRaw) < 0) {
      setError("Valid price is required");
      return;
    }

    if (totalImages === 0) {
      setError("At least one product image is required");
      return;
    }

    setLoading(true);

    let newUploadedUrls: string[] = [];
    if (filesToUpload.length > 0) {
      console.log("=== UPLOAD START ===");
      const uploaded = await uploadFiles(filesToUpload);
      if (!uploaded) {
        setLoading(false);
        setError("Failed to upload one or more images. Please try again.");
        return;
      }
      newUploadedUrls = uploaded;
    }

    const imageUrls = [...savedUrls, ...newUploadedUrls];
    console.log("=== UPLOAD RESULT === all image URLs:", imageUrls);

    if (product) formData.set("id", product.id);
    formData.set("images", JSON.stringify(imageUrls));
    formData.set("is_available", isAvailable ? "true" : "false");
    formData.set("specifications", JSON.stringify(buildSpecifications()));

    console.log("=== SAVING PRODUCT ===", {
      name,
      images: imageUrls,
      categoryId,
    });

    setUploadProgress({
      current: totalImages,
      total: totalImages,
      label: "Saving product to database...",
    });

    const result = await saveProduct(formData);

    setUploadProgress(null);
    setLoading(false);

    if (result.error) {
      console.log("=== SAVE FAILED ===", result.error);
      setError(result.error);
      showToast(result.error);
      return;
    }

    console.log("=== SAVED PRODUCT OBJECT ===", result.product);
    console.log("=== SAVED IMAGES ARRAY ===", result.product?.images);
    console.log("=== DONE ===");

    filePreviewsRef.current.forEach((preview) => URL.revokeObjectURL(preview.previewUrl));

    router.push(redirectTo);
    router.refresh();
  }

  function updateFormField<K extends keyof typeof formState>(
    key: K,
    value: (typeof formState)[K]
  ) {
    setFormState((prev) => ({ ...prev, [key]: value }));
  }

  const totalImageCount = existingUrls.length + selectedFiles.length;
  const progressPercent = uploadProgress
    ? Math.round((uploadProgress.current / uploadProgress.total) * 100)
    : 0;

  return (
    <form
      ref={formRef}
      onSubmit={(e) => e.preventDefault()}
      className="space-y-6"
    >
      {error && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}

      {uploadProgress && (
        <div className="rounded-xl border border-gold/40 bg-gold/5 p-4 space-y-3">
          <div className="flex items-center gap-2 text-gold">
            <Loader2 className="h-4 w-4 animate-spin shrink-0" />
            <span className="text-sm font-medium">{uploadProgress.label}</span>
          </div>
          <div className="h-2.5 rounded-full bg-surface overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-gold-dark to-gold transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-xs text-foreground/50">
            Step {uploadProgress.current} of {uploadProgress.total} ({progressPercent}%)
          </p>
        </div>
      )}

      <div>
        <h3 className="text-sm font-semibold text-gold mb-4">Required Details</h3>
        <div className="space-y-4">
          <Input
            label="Product Name *"
            name="name"
            defaultValue={product?.name}
            placeholder="e.g. Sony WH-1000XM5"
          />
          <Input
            label="Brand *"
            value={formState.brand}
            onChange={(e) => updateFormField("brand", e.target.value)}
            placeholder="e.g. Samsung, Sony, JBL"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Price (₹) *"
              name="price"
              type="number"
              step="0.01"
              min="0"
              defaultValue={product?.price}
            />
            <Select
              label="Category *"
              name="category_id"
              defaultValue={product?.category_id || ""}
            >
              <option value="" disabled>
                Select category
              </option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground/70 mb-2">
              Availability *
            </label>
            <div className="inline-flex rounded-xl border border-border overflow-hidden">
              <button
                type="button"
                onClick={() => setIsAvailable(true)}
                className={`px-5 py-2.5 text-sm font-medium transition-colors ${
                  isAvailable
                    ? "bg-green-500/20 text-green-400"
                    : "bg-surface text-foreground/50 hover:text-foreground"
                }`}
              >
                In Stock
              </button>
              <button
                type="button"
                onClick={() => setIsAvailable(false)}
                className={`px-5 py-2.5 text-sm font-medium transition-colors ${
                  !isAvailable
                    ? "bg-red-500/20 text-red-400"
                    : "bg-surface text-foreground/50 hover:text-foreground"
                }`}
              >
                Out of Stock
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-gold/30 bg-gold/5 p-4 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <label className="block text-sm font-semibold text-gold">
                  Product Images * ({totalImageCount}/{MAX_IMAGES})
                </label>
                <p className="text-xs text-foreground/50 mt-1">
                  Select images — previews appear instantly below. Upload happens when you click Save.
                </p>
              </div>
              {selectedFiles.length > 0 && (
                <span className="shrink-0 rounded-full bg-gold/20 px-3 py-1 text-xs font-medium text-gold">
                  {selectedFiles.length} ready to upload
                </span>
              )}
            </div>

            {totalImageCount > 0 ? (
              <div className="flex flex-wrap gap-4">
                {existingUrls.map((url, i) => (
                  <div key={`existing-${url}-${i}`} className="flex flex-col items-center gap-1.5">
                    <div className="relative w-28 h-28 rounded-xl overflow-hidden border-2 border-green-500/40 shadow-md">
                      <img src={url} alt={`Saved ${i + 1}`} className="w-full h-full object-cover" />
                      <span className="absolute bottom-0 inset-x-0 bg-green-600/80 text-[10px] text-white text-center py-0.5">
                        Saved
                      </span>
                      <button
                        type="button"
                        onClick={() => removeExistingUrl(i)}
                        className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/70 text-white hover:bg-red-600/80 transition-colors"
                        aria-label="Remove saved image"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {filePreviews.map((preview, i) => (
                  <div key={`${preview.file.name}-${preview.file.size}-${i}`} className="flex flex-col items-center gap-1.5">
                    <div className="relative w-28 h-28 rounded-xl overflow-hidden border-2 border-gold/40 shadow-md shadow-gold/10">
                      <img
                        src={preview.previewUrl}
                        alt={`Preview ${i + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[10px] text-gold text-center py-0.5">
                        Pending
                      </span>
                      <button
                        type="button"
                        onClick={() => removeSelectedFile(i)}
                        className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/70 text-white hover:bg-red-600/80 transition-colors"
                        aria-label="Remove image"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-xs text-foreground/50">
                      {formatFileSize(preview.file.size)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gold/30 bg-surface/50 py-8 text-center">
                <ImagePlus className="h-10 w-10 text-gold/50 mb-2" />
                <p className="text-sm text-foreground/50">No images selected yet</p>
              </div>
            )}

            {totalImageCount < MAX_IMAGES && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept={IMAGE_ACCEPT}
                  multiple
                  onChange={handleImageSelect}
                  disabled={loading}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => {
                    console.log("=== SELECT IMAGES CLICKED ===");
                    fileInputRef.current?.click();
                  }}
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-dark to-gold text-black font-semibold text-sm shadow-lg shadow-gold/20 hover:from-gold hover:to-gold-light transition-all disabled:opacity-50"
                >
                  <Upload className="w-5 h-5" />
                  Select Images (JPG, PNG, WebP — max 1MB each)
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-foreground/50 mb-4">Optional Details</h3>
        <div className="space-y-4">
          <Textarea
            label="Description"
            name="description"
            defaultValue={product?.description}
            rows={4}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Model / Version"
              value={formState.model}
              onChange={(e) => updateFormField("model", e.target.value)}
            />
            <Input
              label="Year of Release"
              value={formState.year}
              onChange={(e) => updateFormField("year", e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Warranty"
              value={formState.warranty}
              onChange={(e) => updateFormField("warranty", e.target.value)}
            >
              <option value="">Select warranty</option>
              {WARRANTY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            <Input
              label="Weight"
              value={formState.weight}
              onChange={(e) => updateFormField("weight", e.target.value)}
            />
          </div>
          <Input
            label="Dimensions"
            value={formState.dimensions}
            onChange={(e) => updateFormField("dimensions", e.target.value)}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Connectivity"
              value={formState.connectivity}
              onChange={(e) => updateFormField("connectivity", e.target.value)}
            >
              <option value="">Select connectivity</option>
              {CONNECTIVITY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            <Select
              label="Power Type"
              value={formState.power}
              onChange={(e) => updateFormField("power", e.target.value)}
            >
              <option value="">Select power type</option>
              {POWER_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground/70 mb-2">
              Color Options
            </label>
            {formState.colors.map((color, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <Input
                  placeholder="e.g. Black"
                  value={color}
                  onChange={(e) => {
                    const updated = [...formState.colors];
                    updated[i] = e.target.value;
                    updateFormField("colors", updated);
                  }}
                />
                {formState.colors.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      updateFormField(
                        "colors",
                        formState.colors.filter((_, j) => j !== i)
                      )
                    }
                    className="p-2 rounded-lg hover:bg-red-500/10 text-foreground/50"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => updateFormField("colors", [...formState.colors, ""])}
            >
              <Plus className="w-3 h-3" /> Add Color
            </Button>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground/70 mb-2">
              Custom Specifications
            </label>
            {formState.customSpecs.map((spec, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <Input
                  placeholder="Key"
                  value={spec.key}
                  onChange={(e) => {
                    const updated = [...formState.customSpecs];
                    updated[i] = { ...updated[i], key: e.target.value };
                    updateFormField("customSpecs", updated);
                  }}
                />
                <Input
                  placeholder="Value"
                  value={spec.value}
                  onChange={(e) => {
                    const updated = [...formState.customSpecs];
                    updated[i] = { ...updated[i], value: e.target.value };
                    updateFormField("customSpecs", updated);
                  }}
                />
              </div>
            ))}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                updateFormField("customSpecs", [
                  ...formState.customSpecs,
                  { key: "", value: "" },
                ])
              }
            >
              <Plus className="w-3 h-3" /> Add Specification
            </Button>
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4 border-t border-border">
        <Button
          type="button"
          loading={loading}
          onClick={() => {
            console.log("=== SAVE BUTTON CLICKED ===");
            void handleSave();
          }}
        >
          {loading
            ? uploadProgress?.label?.includes("Saving")
              ? "Saving product..."
              : "Uploading images..."
            : product
              ? "Save Changes"
              : "Create Product"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={loading}
          onClick={() => router.push("/admin/products")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
