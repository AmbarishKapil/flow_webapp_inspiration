import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Placeholder from "./Placeholder";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <Placeholder
      title="Page Not Found"
      description="The page you're looking for doesn't exist yet, but we're building amazing features every day!"
      suggestions={[
        "This page might be part of our upcoming features",
        "Check back soon for new functionality", 
        "In the meantime, explore our existing features"
      ]}
    />
  );
};

export default NotFound;
