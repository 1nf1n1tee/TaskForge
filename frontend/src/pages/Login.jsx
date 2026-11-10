
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Login() {
    const { login, user, loading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!loading && user) {
            navigate("/", { replace: true });
        }
    }, [user, loading, navigate]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await login(email.trim(), password);
            navigate("/", { replace: true });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to sign in. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading || user) {
        return <div className="auth-loading">Preparing your workspace...</div>;
    }

    return (
        <div className="auth-card">
            <div className="auth-card-heading">
                <div className="auth-mini-crest">T</div>
                <p className="auth-eyebrow">TASKFORGE WORKSPACE</p>
                <h2>Welcome Back</h2>
                <p className="auth-subtitle">
                    Sign in to your account
                </p>
            </div>

            {location.state?.message && (
                <div className="auth-success">
                    {location.state.message}
                </div>
            )}

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
                <div className="auth-field">
                    <label htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="auth-field">
                    <label htmlFor="password">Password</label>
                    <div className="password-input-wrap">
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="current-password"
                            required
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword((value) => !value)}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>
                </div>

                <button
                    type="submit"
                    className="auth-submit"
                    disabled={submitting}
                >
                    {submitting ? "Signing In..." : "Sign In"}
                    {!submitting && <span> →</span>}
                </button>
            </form>

            <div className="auth-separator">
                <span />
                <i />
                <span />
            </div>

            <p className="auth-switch">
                New to TaskForge?{" "}
                <Link to="/register">Create an Account</Link>
            </p>
        </div>
    );
}