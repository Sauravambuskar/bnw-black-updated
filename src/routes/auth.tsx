import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { BnwStyles } from "@/components/BnwSite";
import { supabase } from "@/integrations/supabase/client";
import { getAdminAccess } from "@/lib/admin-auth";
import { MEDIA } from "@/lib/media";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin Sign In | BNW Developments" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getAdminAccess().then(({ isAdmin }) => {
      if (active && isAdmin) navigate({ to: "/leads" });
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) {
      setLoading(false);
      setError(signInError.message);
      return;
    }

    const access = await getAdminAccess();
    if (access.error) {
      setLoading(false);
      setError(access.error);
      return;
    }
    if (!access.isAdmin) {
      await supabase.auth.signOut();
      setLoading(false);
      setError("This account does not have admin access.");
      return;
    }

    navigate({ to: "/leads" });
  };

  return (
    <div className="bnw">
      <BnwStyles />
      <div className="page">
        <main
          className="interior-hero"
          style={{ "--hero-image": `url('${MEDIA.backgrounds.hero}')` } as CSSProperties}
        >
          <div className="hero-copy">
            <img
              src={MEDIA.brand.logo}
              alt="BNW Developments"
              className="brand-logo"
              style={{ marginBottom: 30 }}
            />
            <div className="eyebrow">Secure Backend Access</div>
            <h1>
              Admin <span>Sign In.</span>
            </h1>
            <p className="hero-text">
              Access BNW leads, page visits, project enquiries, and campaign attribution.
            </p>
          </div>

          <div className="lead-panel">
            <form onSubmit={onSubmit} className="form-card">
              <h2>Backend login</h2>
              <p>Use an approved BNW administrator account.</p>
              <div style={{ display: "grid", gap: 14 }}>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="Password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
              {error && (
                <p aria-live="polite" style={{ color: "#f87171", marginTop: 14, marginBottom: 0 }}>
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="btn primary"
                style={{ width: "100%", marginTop: 18 }}
              >
                {loading ? "Signing in…" : "Sign In"}
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
