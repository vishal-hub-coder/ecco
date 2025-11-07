import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const VerificationPage = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [verifiedSteps, setVerifiedSteps] = useState([]);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    businessName: "",
    gstNumber: "",
    panNumber: "",
    businessType: "",
    address: "",
    pickupAddress: {
      room: "",
      street: "",
      landmark: "",
      pincode: "",
      city: "",
      state: "",
    },
    bankDetails: {
      accountNumber: "",
      ifsc: "",
      bankName: "",
      branchName: "",
    },
    supplierName: "",
    email: "",
    password: "",
    contactNumber: "",
  });

  const handleChange = (e, section, field) => {
    const value = e.target.value;
    if (section) {
      setFormData({
        ...formData,
        [section]: { ...formData[section], [field]: value },
      });
    } else {
      setFormData({ ...formData, [field]: value });
    }
  };

  const validateStep = (step) => {
    switch (step) {
      case 1:
        return (
          formData.businessName &&
          formData.gstNumber &&
          formData.panNumber &&
          formData.businessType &&
          formData.address
        );
      case 2:
        return (
          formData.pickupAddress.room &&
          formData.pickupAddress.street &&
          formData.pickupAddress.landmark &&
          formData.pickupAddress.pincode &&
          formData.pickupAddress.city &&
          formData.pickupAddress.state
        );
      case 3:
        return (
          formData.bankDetails.accountNumber &&
          formData.bankDetails.ifsc &&
          formData.bankDetails.bankName &&
          formData.bankDetails.branchName
        );
      case 4:
        return (
          formData.supplierName &&
          formData.email &&
          formData.password &&
          formData.contactNumber
        );
      default:
        return false;
    }
  };

 // ✅ Submit API
// ✅ Submit API
const handleSubmit = async () => {
  try {
    // Step 1️⃣ — Save verification details
    const res = await axios.post(
      "http://localhost:5000/api/verification/submit", // ✅ correct URL
      formData,
      { headers: { "Content-Type": "application/json" } }
    );

    console.log("✅ Seller verification form submitted:", res.data);

    // Step 2️⃣ — Trigger verification (for admin notification)
   if (res.data?.data?._id) {
  const sellerId = res.data.data._id;

  // ✅ Save sellerId locally for later use
  localStorage.setItem("sellerId", sellerId);

  // ✅ Notify admin about new verification
  await axios.post("http://localhost:5000/api/verification/verify-documents", {
    sellerId,
  });

  console.log("🔔 Notification sent to admin");
}


    alert("🎉 Verification completed! Admin will approve your account soon.");
    navigate("/seller-login");
  } catch (error) {
    console.error("❌ Error:", error);
    alert(error.response?.data?.message || "Something went wrong!");
  }
};



  const handleVerify = (step) => {
    if (!validateStep(step)) {
      alert("⚠️ Please fill all required fields before continuing.");
      return;
    }

    if (!verifiedSteps.includes(step)) {
      setVerifiedSteps([...verifiedSteps, step]);
    }

    if (step < 4) {
      setActiveStep(step + 1);
      alert(`✅ Step ${step} verified successfully!`);
    } else {
      handleSubmit();
    }
  };

  const isVerified = (step) => verifiedSteps.includes(step);

  const stepTitles = [
    "Business Details",
    "Pickup Address",
    "Bank Details",
    "Supplier Details",
  ];

  const rightContent = {
    1: {
      title: "🧾 Why we need your business details",
      points: [
        "Business name helps us identify your store officially.",
        "GST details ensure your business is registered and verified.",
        "All invoices will be generated under your registered business name.",
      ],
    },
    2: {
      title: "📦 Why we need pickup address",
      points: [
        "Pickup address is used to collect your products after order confirmation.",
        "Accurate pickup address ensures timely deliveries.",
        "Multiple pickup addresses can be added later.",
      ],
    },
    3: {
      title: "🏦 Why we need bank details",
      points: [
        "Payments are directly transferred to your verified bank account.",
        "Bank details must match your registered business name.",
        "You can change your bank account after admin verification.",
      ],
    },
    4: {
      title: "👤 Why we need supplier details",
      points: [
        "Supplier name ensures your brand identity on the platform.",
        "Contact number helps us reach you for verification or support.",
        "This data builds trust between seller and buyer.",
      ],
    },
  };

  return (
    <div className="min-h-screen flex bg-[#f7f8fa] font-sans">
      {/* LEFT SIDE */}
      <div className="w-full lg:w-2/3 bg-white shadow-xl rounded-r-3xl p-10">
        <h1 className="text-3xl font-bold text-pink-600 mb-8">
          V-Mart Seller Verification
        </h1>

        {/* Stepper */}
        <div className="flex justify-between items-center mb-10">
          {stepTitles.map((title, i) => {
            const stepNum = i + 1;
            return (
              <div key={i} className="flex flex-col items-center w-1/4">
                <div
                  className={`flex items-center justify-center w-12 h-12 rounded-full border-4 ${
                    activeStep === stepNum
                      ? "border-purple-600 bg-purple-100"
                      : isVerified(stepNum)
                      ? "border-green-600 bg-green-100"
                      : "border-gray-300 bg-gray-100"
                  }`}
                >
                  {isVerified(stepNum) ? "✅" : stepNum}
                </div>
                <p
                  className={`mt-2 text-sm font-semibold ${
                    activeStep === stepNum
                      ? "text-purple-700"
                      : isVerified(stepNum)
                      ? "text-green-600"
                      : "text-gray-500"
                  }`}
                >
                  {title}
                </p>
              </div>
            );
          })}
        </div>

        {/* Step Form Section */}
        <div className="border p-8 rounded-2xl shadow-md bg-gray-50 space-y-4">
          {/* STEP 1 */}
          {activeStep === 1 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-gray-700">Business Details</h2>
              <input type="text" placeholder="Business Name" value={formData.businessName} onChange={(e) => handleChange(e, null, "businessName")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="GST Number" value={formData.gstNumber} onChange={(e) => handleChange(e, null, "gstNumber")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="PAN Number" value={formData.panNumber} onChange={(e) => handleChange(e, null, "panNumber")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="Business Type" value={formData.businessType} onChange={(e) => handleChange(e, null, "businessType")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="Business Address" value={formData.address} onChange={(e) => handleChange(e, null, "address")} className="w-full border px-3 py-2 rounded-lg" />
              <button onClick={() => handleVerify(1)} className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">Verify & Next</button>
            </div>
          )}

          {/* STEP 2 */}
          {activeStep === 2 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-gray-700">Pickup Address</h2>
              <input type="text" placeholder="Room / Floor" value={formData.pickupAddress.room} onChange={(e) => handleChange(e, "pickupAddress", "room")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="Street" value={formData.pickupAddress.street} onChange={(e) => handleChange(e, "pickupAddress", "street")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="Landmark" value={formData.pickupAddress.landmark} onChange={(e) => handleChange(e, "pickupAddress", "landmark")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="number" placeholder="Pincode" value={formData.pickupAddress.pincode} onChange={(e) => handleChange(e, "pickupAddress", "pincode")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="City" value={formData.pickupAddress.city} onChange={(e) => handleChange(e, "pickupAddress", "city")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="State" value={formData.pickupAddress.state} onChange={(e) => handleChange(e, "pickupAddress", "state")} className="w-full border px-3 py-2 rounded-lg" />
              <button onClick={() => handleVerify(2)} className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">Verify Address</button>
            </div>
          )}

          {/* STEP 3 */}
          {activeStep === 3 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-gray-700">Bank Details</h2>
              <input type="text" placeholder="Account Number" value={formData.bankDetails.accountNumber} onChange={(e) => handleChange(e, "bankDetails", "accountNumber")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="IFSC Code" value={formData.bankDetails.ifsc} onChange={(e) => handleChange(e, "bankDetails", "ifsc")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="Bank Name" value={formData.bankDetails.bankName} onChange={(e) => handleChange(e, "bankDetails", "bankName")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="text" placeholder="Branch Name" value={formData.bankDetails.branchName} onChange={(e) => handleChange(e, "bankDetails", "branchName")} className="w-full border px-3 py-2 rounded-lg" />
              <button onClick={() => handleVerify(3)} className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition">Verify Bank</button>
            </div>
          )}

          {/* STEP 4 */}
          {activeStep === 4 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-gray-700">Supplier Details</h2>
              <input type="text" placeholder="Supplier Name" value={formData.supplierName} onChange={(e) => handleChange(e, null, "supplierName")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="email" placeholder="Email" value={formData.email} onChange={(e) => handleChange(e, null, "email")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="password" placeholder="Password" value={formData.password} onChange={(e) => handleChange(e, null, "password")} className="w-full border px-3 py-2 rounded-lg" />
              <input type="number" placeholder="Contact Number" value={formData.contactNumber} onChange={(e) => handleChange(e, null, "contactNumber")} className="w-full border px-3 py-2 rounded-lg" />
              <button onClick={() => handleVerify(4)} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">Complete Verification</button>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="hidden lg:flex flex-col w-1/3 p-10 bg-[#f7f8fa] border-l border-gray-200">
        <h2 className="text-xl font-bold text-gray-700 mb-4">
          {rightContent[activeStep].title}
        </h2>
        <ul className="list-disc ml-6 text-gray-600 space-y-2">
          {rightContent[activeStep].points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default VerificationPage;
