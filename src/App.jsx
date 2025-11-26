import React, { useState, useEffect } from "react";
import "./App.css"; // ← استایل جدا

const TIMEZONES = {
    "Atlanta (USA)": "America/New_York",
    "Tehran (Iran)": "Asia/Tehran",
    "London (UK)": "Europe/London",
    "Tokyo (Japan)": "Asia/Tokyo",
    "Sydney (Australia)": "Australia/Sydney",
};

export default function WorldClock() {
    const [selectedCountry, setSelectedCountry] = useState("Atlanta (USA)");
    const [tick, setTick] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setTick((t) => t + 1), 1000);
        return () => clearInterval(id);
    }, []);

    const getTimeString = (tz) => {
        return new Date().toLocaleTimeString("fa-IR", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
            timeZone: tz,
        });
    };

    const tz = TIMEZONES[selectedCountry];
    const timeString = getTimeString(tz);

    return (
        <div className="wc-wrapper">
            <div className="wc-card">
                <label className="wc-label" htmlFor="country-select">
                    انتخاب کشور
                </label>

                <select
                    id="country-select"
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="wc-select"
                >
                    {Object.keys(TIMEZONES).map((country) => (
                        <option key={country} value={country}>
                            {country}
                        </option>
                    ))}
                </select>

                <div className="wc-clock">
                    {timeString}
                </div>

                <div className="wc-footer">
                    <small>Time Zone: {tz}</small>
                </div>
            </div>
        </div>
    );
}
