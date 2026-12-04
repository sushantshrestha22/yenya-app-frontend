import { useState, useRef, type ChangeEvent, type FormEvent } from "react";

type Props = {
  baseUrl?: string;
};

const Users = ({ baseUrl = "" }: Props) => {
  const [userId, setUserId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] ?? null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!userId.trim()) return setError("User ID is required.");
    if (!file) return setError("Please select a file.");

    const formData = new FormData();
    formData.append("file", file); // match your backend field name

    try {
      setLoading(true);

      const response = await fetch(
        `${baseUrl}/users/${encodeURIComponent(userId.trim())}/profile-image`,
        { method: "POST", body: formData },
      );

      if (!response.ok) throw new Error(`Upload failed (${response.status})`);

      setMessage("Profile image uploaded successfully.");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="userId">User ID</label>
          <input
            id="userId"
            name="userId"
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter user ID"
          />
        </div>

        <div>
          <label htmlFor="profileImage">Profile Image</label>
          <input
            id="profileImage"
            name="profileImage"
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Uploading..." : "Upload"}
        </button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default Users;
