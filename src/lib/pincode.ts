/**
 * Indian Pincode Auto-Fill Helper
 * Combines offline quick mapping for major metropolitan hubs with dynamic API fallback.
 */

interface PincodeResult {
  city: string;
  state: string;
  success: boolean;
}

const LOCAL_PINCODE_MAP: Record<string, { city: string; state: string }> = {
  "110001": { city: "New Delhi", state: "Delhi" },
  "110002": { city: "Central Delhi", state: "Delhi" },
  "400001": { city: "Mumbai", state: "Maharashtra" },
  "400002": { city: "Mumbai", state: "Maharashtra" },
  "560001": { city: "Bengaluru", state: "Karnataka" },
  "560002": { city: "Bengaluru", state: "Karnataka" },
  "380001": { city: "Ahmedabad", state: "Gujarat" },
  "380015": { city: "Ahmedabad", state: "Gujarat" },
  "600001": { city: "Chennai", state: "Tamil Nadu" },
  "700001": { city: "Kolkata", state: "West Bengal" },
  "302001": { city: "Jaipur", state: "Rajasthan" },
  "395001": { city: "Surat", state: "Gujarat" },
  "500001": { city: "Hyderabad", state: "Telangana" },
  "411001": { city: "Pune", state: "Maharashtra" },
};

export async function lookupPincode(pincode: string): Promise<PincodeResult> {
  const cleanPin = pincode.trim().replace(/\D/g, "");

  if (cleanPin.length !== 6) {
    return { city: "", state: "", success: false };
  }

  // 1. Quick local check
  if (LOCAL_PINCODE_MAP[cleanPin]) {
    return {
      city: LOCAL_PINCODE_MAP[cleanPin].city,
      state: LOCAL_PINCODE_MAP[cleanPin].state,
      success: true,
    };
  }

  // 2. Fetch from Postal Pincode API
  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${cleanPin}`);
    const data = await res.json();

    if (Array.isArray(data) && data[0]?.Status === "Success" && data[0]?.PostOffice?.length > 0) {
      const postOffice = data[0].PostOffice[0];
      const city = postOffice.District || postOffice.Block || postOffice.Name;
      const state = postOffice.State;

      return { city, state, success: true };
    }
  } catch (err) {
    console.error("Pincode lookup error:", err);
  }

  return { city: "", state: "", success: false };
}
