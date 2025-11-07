import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const ListingContext = createContext();

export const ListingProvider = ({ children }) => {
  const [activeCount, setActiveCount] = useState(0);
  const [inactive, setInactive] = useState(0);
  const [blocked , setBlocked] = useState(0);
  const [archived , setArchived] = useState(0);
  const [activation , setActivation] = useState(0);
  const [listings, setListings] = useState([]);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const token = localStorage.getItem("sellerToken");
        const res = await axios.get("http://localhost:5000/api/seller/listings", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setListings(res.data);
        const active = res.data.filter((item) => item.status === "Active").length;
        setActiveCount(active);
        const inactive = res.data.filter((items)=> items.status ==="Inactive").length;
        setInactive(inactive);
        const blocked = res.data.filter((b_items)=> b_items.status === "Blocked").length;
        setBlocked(blocked);
        const archive = res.data.filter((archive_id)=> archive_id.status === "Archived").length;
        setArchived(archive);
        const activations = res.data.filter((activation_id)=> activation_id.status === "Ready for Activation").length;
        setActivation(activations);
      } catch (err) {
        console.error("Error fetching listings:", err);
      }
    };

    fetchListings();
  }, []);

  return (
    <ListingContext.Provider value={{ activeCount, listings , inactive, blocked , archived, activation}}>
      {children}
    </ListingContext.Provider>
  );
};
