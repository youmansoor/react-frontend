
import React, { useEffect, useState } from "react";
import API_URL from "./config/api";

function App() {
    const [items, setItems] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    // GET: Fetch existing items
    async function getItems() {
        try {
            const response = await fetch(`${API_URL}/items`);

            if (!response.ok) {
                throw new Error("Failed to load items");
            }

            const data = await response.json();
            setItems(data);

        } catch (error) {
            console.error(error);
            setMessage("Unable to load items.");
        }
    }

    // POST: Save new item
    async function handleSubmit(e) {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(`${API_URL}/items`, {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    title: title,
                    description: description
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to save item");
            }

            // Add saved item to the screen
            setItems(previousItems => [data, ...previousItems]);

            setTitle("");
            setDescription("");

            setMessage("Item saved successfully!");

        } catch (error) {
            console.error("Save Error:", error);
            setMessage(error.message);

        } finally {
            setLoading(false);
        }
    }

    // Load items when page opens
    useEffect(() => {
        getItems();
    }, []);

    return (
        <div style={{
            maxWidth: "700px",
            margin: "40px auto",
            padding: "20px",
            fontFamily: "Arial"
        }}>

            <h1>Item Management</h1>

            <h2>Add New Item</h2>

            <form onSubmit={handleSubmit}>

                <div style={{ marginBottom: "15px" }}>
                    <label>Title</label>

                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter item title"
                        required
                        style={{
                            width: "100%",
                            padding: "12px",
                            marginTop: "5px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Description</label>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter item description"
                        required
                        rows="4"
                        style={{
                            width: "100%",
                            padding: "12px",
                            marginTop: "5px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        padding: "12px 25px",
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        cursor: "pointer"
                    }}
                >
                    {loading ? "Saving..." : "Save Item"}
                </button>

            </form>

            {message && (
                <p>{message}</p>
            )}

            <hr />

            <h2>Saved Items</h2>

            {items.length === 0 ? (
                <p>No items available.</p>
            ) : (
                items.map((item) => (
                    <div
                        key={item._id}
                        style={{
                            border: "1px solid #ddd",
                            padding: "15px",
                            marginBottom: "12px",
                            borderRadius: "8px"
                        }}
                    >
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                    </div>
                ))
            )}

        </div>
    );
}

export default App;
