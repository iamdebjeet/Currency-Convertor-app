import { useEffect, useState } from "react";

function useCurrencyInfo() {
    const [data, setData] = useState({});
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://open.er-api.com/v6/latest/USD")
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`Currency API request failed: ${res.status}`);
                }
                return res.json();
            })
            .then((res) => {
                if (res.result !== "success") {
                    throw new Error(`Currency API returned error: ${res.error_type || "unknown"}`);
                }
                setData({
                    rates: res.rates || {},
                    base: res.base_code || "USD",
                    lastUpdated: res.time_last_update_utc || res.time_last_update_unix || "",
                });
            })
            .catch((fetchError) => {
                console.error("Failed to load currency data:", fetchError);
                setError(fetchError.message);
                setData({ rates: {}, base: "USD", lastUpdated: "" });
            });
    }, []);

    return { ...data, error };
}

export default useCurrencyInfo;