"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Save, Upload } from "lucide-react";
import type { ShopSettings } from "@/lib/types";
import { saveSettings } from "@/lib/actions";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { IMAGE_ACCEPT, validateSettingsImageFile } from "@/lib/image-validation";
import { uploadShopAsset } from "@/lib/upload-shop-asset";

interface SettingsFormProps {
  settings: ShopSettings;
}

export function SettingsForm({ settings }: SettingsFormProps) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [logo, setLogo] = useState(settings.logo);
  const [banner, setBanner] = useState(settings.banner);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState(false);

  async function handleImageUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    type: "logo" | "banner"
  ) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const validationError = validateSettingsImageFile(file);
    if (validationError) {
      showToast(validationError);
      return;
    }

    if (type === "logo") setUploadingLogo(true);
    else setUploadingBanner(true);

    const result = await uploadShopAsset(
      file,
      type === "logo" ? "branding/logo" : "branding/banner"
    );

    if (type === "logo") setUploadingLogo(false);
    else setUploadingBanner(false);

    if (result.error) {
      showToast(result.error);
      return;
    }

    if (result.url) {
      if (type === "logo") setLogo(result.url);
      else setBanner(result.url);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    formData.set("logo", logo);
    formData.set("banner", banner);

    const result = await saveSettings(formData);
    setLoading(false);
    if (result.success) setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
      <div className="bg-surface border border-border rounded-2xl p-6 space-y-5">
        <h3 className="font-semibold text-gold">Shop Information</h3>
        <Input label="Shop Name" name="shop_name" defaultValue={settings.shop_name} />
        <Input label="Tagline" name="tagline" defaultValue={settings.tagline} />
        <Textarea label="Address" name="address" defaultValue={settings.address} rows={3} />
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 space-y-5">
        <h3 className="font-semibold text-gold">Contact & Social</h3>
        <Input label="Phone" name="phone" defaultValue={settings.phone} />
        <Input label="WhatsApp" name="whatsapp" defaultValue={settings.whatsapp} />
        <Input label="Instagram URL" name="instagram" defaultValue={settings.instagram} />
      </div>

      <div className="bg-surface border border-border rounded-2xl p-6 space-y-5">
        <h3 className="font-semibold text-gold">Branding</h3>
        <div>
          <label className="block text-sm font-medium text-foreground/70 mb-2">Logo</label>
          {logo && (
            <img src={logo} alt="Logo" className="w-16 h-16 rounded-lg object-cover mb-2" />
          )}
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-light border border-border text-sm cursor-pointer hover:border-gold/50">
            <Upload className="w-4 h-4" />
            {uploadingLogo ? "Uploading..." : "Upload Logo"}
            <input
              type="file"
              accept={IMAGE_ACCEPT}
              onChange={(e) => handleImageUpload(e, "logo")}
              disabled={uploadingLogo}
              className="hidden"
            />
          </label>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground/70 mb-2">
            Hero Banner
          </label>
          {banner && (
            <img
              src={banner}
              alt="Banner"
              className="w-full h-32 rounded-lg object-cover mb-2"
            />
          )}
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-light border border-border text-sm cursor-pointer hover:border-gold/50">
            <Upload className="w-4 h-4" />
            {uploadingBanner ? "Uploading..." : "Upload Banner"}
            <input
              type="file"
              accept={IMAGE_ACCEPT}
              onChange={(e) => handleImageUpload(e, "banner")}
              disabled={uploadingBanner}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {success && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-green-400 text-sm"
        >
          Settings saved successfully!
        </motion.p>
      )}

      <Button type="submit" loading={loading}>
        <Save className="w-4 h-4" />
        Save Settings
      </Button>
    </form>
  );
}
