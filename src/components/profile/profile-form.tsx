"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

const inputCls =
  "h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60";

// next.config.ts-এ অনুমোদিত host-গুলোই শুধু গ্রহণ করি
function isAllowedImage(url: string) {
  if (!url) return true;
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" &&
      (u.hostname === "i.ibb.co" ||
        u.hostname === "lh3.googleusercontent.com" ||
        u.hostname.endsWith(".supabase.co"))
    );
  } catch {
    return false;
  }
}

interface ProfileUser {
  name?: string | null;
  email: string;
  image?: string | null;
  role?: string;
  phone?: string | null;
  bio?: string | null;
}

function Form({ user }: { user: ProfileUser }) {
  const router = useRouter();
  const [name, setName] = useState(user.name ?? "");
  const [image, setImage] = useState(user.image ?? "");
  const [phone, setPhone] = useState(user.phone ?? "");
  const [bio, setBio] = useState(user.bio ?? "");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const img = image.trim();
    const ph = phone.trim();

    if (n.length < 2 || n.length > 60) return toast.error("Name must be 2 to 60 characters");
    if (!isAllowedImage(img)) {
      return toast.error("Use an https image link from imgbb (i.ibb.co) or Google");
    }
    if (ph && !/^[0-9+\-\s()]{6,20}$/.test(ph)) return toast.error("Enter a valid phone number");
    if (bio.length > 300) return toast.error("Bio must be 300 characters or fewer");

    setSaving(true);
    const { error } = await authClient.updateUser({
      name: n,
      image: img || null,
      phone: ph,
      bio: bio.trim(),
    });
    setSaving(false);

    if (error) return toast.error(error.message ?? "Could not update profile");
    toast.success("Profile updated");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl space-y-5 rounded-xl border border-border bg-card p-6"
    >
      <div className="flex items-center gap-4">
        <span className="flex size-14 items-center justify-center rounded-full bg-accent text-xl font-bold text-primary">
          {(name || user.email).charAt(0).toUpperCase()}
        </span>
        <div>
          <p className="font-semibold">{user.name || "Your account"}</p>
          <p className="text-sm capitalize text-muted-foreground">{user.role ?? "buyer"}</p>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium">Email</label>
        <input id="email" value={user.email} disabled className={inputCls} />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="name" className="text-sm font-medium">Full name</label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          required
          className={inputCls}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="image" className="text-sm font-medium">Photo link</label>
        <input
          id="image"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="https://i.ibb.co/..."
          className={inputCls}
        />
        <p className="text-xs text-muted-foreground">
          Upload a photo to imgbb.com and paste the direct image link. Leave empty to remove.
        </p>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="phone" className="text-sm font-medium">Phone (optional)</label>
        <input
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+8801XXXXXXXXX"
          className={inputCls}
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="bio" className="text-sm font-medium">Bio (optional)</label>
        <textarea
          id="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={3}
          maxLength={300}
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <p className="text-right text-xs text-muted-foreground">{bio.length}/300</p>
      </div>

      <Button type="submit" isDisabled={saving}>
        {saving ? "Saving..." : "Save changes"}
      </Button>
    </form>
  );
}

export function ProfileForm() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <div className="h-96 max-w-xl animate-pulse rounded-xl bg-muted" />;
  if (!session) return null;

  return <Form user={session.user as unknown as ProfileUser} />;
}