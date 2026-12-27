require("dotenv").config();

const express = require("express");
const supabase = require("./config/supabase");

const app = express();
const PORT = 3000;
console.log("Donate Food route is ready");

app.use(express.json());

app.get("/", (req, res) => {
    res.send("FoodBridge Backend is running!");
});

app.get("/test-db", async (req, res) => {
    const { data, error } = await supabase
        .from("food")
        .select("id, food_name, quantity, location, pickup_time, status, created_at")
        .limit(1);
        app.post("/donate-food", async (req, res) => {
    const {
        food_name,
        quantity,
        location,
        pickup_time
    } = req.body;

    if (!food_name || !quantity || !location || !pickup_time) {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    const { data, error } = await supabase
        .from("food")
        .insert([
            {
                food_name,
                quantity: Number(quantity),
                location,
                pickup_time,
                status: "Available"
            }
        ])
        .select("id, food_name, quantity, location, pickup_time, status");

    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }

    res.status(201).json({
        message: "Food donated successfully!",
        data
    });
});

    if (error) {
        return res.status(500).json({ error: error.message });
    }

    res.json({
        message: "Supabase connected!",
        data
    });
});

app.listen(PORT, () => {
    console.log(`FoodBridge server running on port ${PORT}`);
});