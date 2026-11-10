
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Register() {
    const { register, user, loading } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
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

        if (password.length < 8) {
            setError("Your password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Your passwords do not match.");
            return;
        }

        setSubmitting(true);

        try {
            await register(name.trim(), email.trim(), password);

            navigate("/login", {
                replace: true,
                state: {
                    message: "Your account has been created. Please sign in.",
                },
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create your account. Please try again."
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
                <h2>Create Account</h2>
                <p className="auth-subtitle">
                    Set up your personal workspace
                </p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
                <div className="auth-field">
                    <label htmlFor="name">Full Name</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        autoComplete="name"
                        required
                    />
                </div>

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
                            placeholder="At least 8 characters"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="new-password"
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

                <div className="auth-field">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input
                        id="confirmPassword"
                        type="password"
                        placeholder="Enter your password again"
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        autoComplete="new-password"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="auth-submit"
                    disabled={submitting}
                >
                    {submitting ? "Creating Account..." : "Create Account"}
                    {!submitting && <span> →</span>}
                </button>
            </form>

            <div className="auth-separator">
                <span />
                <i />
                <span />
            </div>

            <p className="auth-switch">
                Already have an account?{" "}
                <Link to="/login">Sign In</Link>
            </p>
        </div>
    );
}
