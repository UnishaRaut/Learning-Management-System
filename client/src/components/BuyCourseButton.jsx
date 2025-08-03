import React from "react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

const BuyCourseButton = ({ course }) => {
  const navigate = useNavigate();

  const purchaseCourseHandler = () => {
    if (!course) {
      alert("Course data is missing, cannot proceed to payment.");
      return;
    }
    // Navigate to PaymentPage with course info in state
    navigate("/student/payment", { state: { course } });
  };

  return (
    <Button onClick={purchaseCourseHandler} className="w-full bg-indigo-600 hover:bg-indigo-600">
      Purchase Course
    </Button>
  );
};

export default BuyCourseButton;
