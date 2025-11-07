import React from "react";
import { Link } from "react-router-dom";
import { User, UserCog, Banknote } from "lucide-react";

const Profile = () => {
  const profileSections = [
    {
      id: 1,
      icon: <User className="text-blue-600 w-8 h-8" />,
      title: "Account",
      description:
        "View your display information, pickup address, login detail and primary details",
      path: "/seller/profile/account",
    },
    {
      id: 2,
      icon: <UserCog className="text-blue-600 w-8 h-8" />,
      title: "Account Manager",
      description: "View your account manager details",
      path: "/seller/account-manager",
    },
    {
      id: 3,
      icon: <Banknote className="text-blue-600 w-8 h-8" />,
      title: "Bank Details",
      description: "View your bank details",
      path: "/seller/bank-details",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="text-sm text-gray-500 mb-2">
        Home <span className="mx-1">{">"}</span>{" "}
        <span className="text-gray-700 font-medium">Manage Profile</span>
      </div>

      <h1 className="text-2xl font-semibold mb-1 text-gray-800">
        Manage Profile
      </h1>
      <p className="text-sm text-green-600 mb-6">Your account is ACTIVE</p>

      <div className="space-y-4">
        {profileSections.map((section) => (
          <div
            key={section.id}
            className="flex justify-between items-center border border-gray-200 rounded-lg bg-white shadow-sm hover:shadow-md p-5 transition-all"
          >
            <div className="flex items-center gap-4">
              {section.icon}
              <div>
                <h3 className="text-lg font-medium text-gray-800">
                  {section.title}
                </h3>
                <p className="text-sm text-gray-500">{section.description}</p>
              </div>
            </div>

            <Link
              to={section.path}
              className="border border-blue-600 text-blue-600 px-5 py-1.5 rounded-md hover:bg-blue-600 hover:text-white transition-all"
            >
              View
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
