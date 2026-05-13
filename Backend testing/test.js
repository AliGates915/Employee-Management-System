import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import Company from "./models/Company.js";

console.log("🌐 Connecting to DB...");
await mongoose.connect(process.env.MONGO_URI);
console.log("✅ Connected");

try {
  console.log("🔧 Regenerating missing company codes...");

  const companies = await Company.find({
    $or: [
      { companyCode: { $exists: false } },
      { companyCode: "" },
      { companyCode: null }
    ]
  });

  console.log(`🧾 Found ${companies.length} companies`);

  for (const company of companies) {
    company.companyCode = ""; // 🔥 IMPORTANT
    await company.save();
    console.log(`✔ Fixed: ${company.companyName} → ${company.companyCode}`);
  }

  console.log("✅ All company codes fixed");
} catch (err) {
  console.error("❌ Error:", err.message);
}

process.exit();
