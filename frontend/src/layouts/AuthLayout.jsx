
import { Outlet } from "react-router-dom";
import "./AuthLayout.css";

export default function AuthLayout() {
    return (
        <div className="auth-shell">
            <section className="auth-brand-panel">
                <div className="brand-content">
                    <div className="brand-crest">
                        <span>T</span>
                    </div>

                    <h1 className="brand-name">TaskForge</h1>

                    <div className="brand-divider">
                        <span />
                        <i />
                        <span />
                    </div>

                    <div className="brand-decoration">
                        <div className="decoration-frame">
                            <div className="decoration-inner">
                                <span className="decoration-letter">T</span>
                            </div>
                        </div>
                    </div>

                    <p className="brand-caption">
                        PLAN <span>•</span> ORGANIZE <span>•</span> ACHIEVE
                    </p>
                </div>

                <div className="brand-footer">
                    <span>EST. 2026</span>
                    <span>THE TASKFORGE WORKSPACE</span>
                </div>
            </section>

            <section className="auth-form-panel">
                <div className="auth-form-wrapper">
                    <Outlet />
                </div>
            </section>
        </div>
    );
}
