import React, { useState } from "react";

export default function GetInTouch() {
 
    const ACCESS_KEY = "8c431a22-72ad-498c-b0da-5cc2684fc2a0"; 

    const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false); // New state to disable the button

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((s) => ({ ...s, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        
        // 1. Basic Validation Check
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            setStatus("Please fill the required fields.");
            return;
        }

        setLoading(true);
        setStatus("Sending...");

        // 2. Prepare the data payload, including the access key
        const data = {
            ...form,
            access_key: ACCESS_KEY,
            // You can add hidden fields here, e.g., "subject": "New Contact Form Submission"
        };
        
        // 3. Send the request to Web3Forms API
        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(data)
            });

            const json = await response.json();

            if (json.success) {
                setStatus("Message sent. Thank you!");
                setForm({ name: "", email: "", phone: "", message: "" }); // Clear the form
            } else {
                console.error("Web3Forms Error:", json);
                setStatus(`Submission failed: ${json.message || "An error occurred."}`);
            }
        } catch (error) {
            console.error("Fetch Error:", error);
            setStatus("An unexpected network error occurred.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form className="form-card glass" onSubmit={handleSubmit} noValidate>
            <h3 className="form-title">Get in touch</h3>

            {/* Note: Web3Forms accepts data via the JSON body, so the hidden input
                is not strictly necessary but can be added for redundancy/simplicity. */}
            <input type="hidden" name="access_key" value={ACCESS_KEY} /> 

            <div className="form-grid">
                <label className={`form-field ${form.name ? "filled" : ""}`}>
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="floating-input"
                        placeholder=" "
                        aria-label="Full name"
                        disabled={loading} // Disable during submission
                    />
                    <span className="floating-label">Full name *</span>
                </label>

                <label className={`form-field ${form.email ? "filled" : ""}`}>
                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="floating-input"
                        placeholder=" "
                        aria-label="Email"
                        disabled={loading}
                    />
                    <span className="floating-label">Email *</span>
                </label>

                <label className={`form-field ${form.phone ? "filled" : ""}`}>
                    <input
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        className="floating-input"
                        placeholder=" "
                        aria-label="Phone (optional)"
                        disabled={loading}
                    />
                    <span className="floating-label">Phone (optional)</span>
                </label>
            </div>

            <label className={`form-field form-field--full ${form.message ? "filled" : ""}`}>
                <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    className="floating-input floating-textarea"
                    placeholder=" "
                    rows="5"
                    aria-label="Message"
                    disabled={loading}
                />
                <span className="floating-label">Message *</span>
            </label>

            <div className="form-actions">
                <button 
                    type="submit" 
                    className="btn-primary form-submit"
                    disabled={loading} // Disable the button while loading
                >
                    {loading ? 'Sending...' : 'Send message'}
                </button>
            </div>

            <div className="form-status" aria-live="polite">{status}</div>
        </form>
    );
}